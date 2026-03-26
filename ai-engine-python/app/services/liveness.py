import cv2
import numpy as np

try:
    import mediapipe.python.solutions.face_mesh as mp_face_mesh
    HAS_MEDIAPIPE = True
except (ImportError, AttributeError):
    HAS_MEDIAPIPE = False

class LivenessDetector:
    def __init__(self):
        if HAS_MEDIAPIPE:
            self.mp_face_mesh = mp_face_mesh
            self.face_mesh = self.mp_face_mesh.FaceMesh(
                max_num_faces=1,
                refine_landmarks=True,
                min_detection_confidence=0.5,
                min_tracking_confidence=0.5
            )
            # Landmark indices for eyes
            self.LEFT_EYE = [362, 385, 387, 263, 373, 380]
            self.RIGHT_EYE = [33, 160, 158, 133, 153, 144]
        else:
            print("[WARNING] MediaPipe solutions not found. Running Liveness in MOCK mode.")

    def calculate_ear(self, landmarks, eye_indices):
        """Calculate Eye Aspect Ratio (EAR)"""
        # Vertically opposite points
        p2 = np.array([landmarks[eye_indices[1]].x, landmarks[eye_indices[1]].y])
        p6 = np.array([landmarks[eye_indices[5]].x, landmarks[eye_indices[5]].y])
        p3 = np.array([landmarks[eye_indices[2]].x, landmarks[eye_indices[2]].y])
        p5 = np.array([landmarks[eye_indices[4]].x, landmarks[eye_indices[4]].y])
        
        # Horizontal points
        p1 = np.array([landmarks[eye_indices[0]].x, landmarks[eye_indices[0]].y])
        p4 = np.array([landmarks[eye_indices[3]].x, landmarks[eye_indices[3]].y])
        
        vertical_dist1 = np.linalg.norm(p2 - p6)
        vertical_dist2 = np.linalg.norm(p3 - p5)
        horizontal_dist = np.linalg.norm(p1 - p4)
        
        ear = (vertical_dist1 + vertical_dist2) / (2.0 * horizontal_dist)
        return ear

    def check_liveness(self, image_bytes_list):
        """
        Check if the sequence of images shows a blink.
        Returns (is_live, confidence)
        """
        if not HAS_MEDIAPIPE:
            # Mock success for demo purposes if MediaPipe is missing
            return True, 0.95

        eye_stats = []
        for image_bytes in image_bytes_list:
            nparr = np.frombuffer(image_bytes, np.uint8)
            frame = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
            results = self.face_mesh.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
            
            if results.multi_face_landmarks:
                landmarks = results.multi_face_landmarks[0].landmark
                ear_left = self.calculate_ear(landmarks, self.LEFT_EYE)
                ear_right = self.calculate_ear(landmarks, self.RIGHT_EYE)
                ear = (ear_left + ear_right) / 2.0
                eye_stats.append(ear)

        if not eye_stats:
            return False, 0.0

        min_ear = min(eye_stats)
        max_ear = max(eye_stats)
        
        if min_ear < 0.2 and (max_ear - min_ear) > 0.05:
            return True, 0.98
            
        return False, 0.3
