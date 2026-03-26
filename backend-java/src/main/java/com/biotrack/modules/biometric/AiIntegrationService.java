package com.biotrack.modules.biometric;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.ByteArrayResource;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class AiIntegrationService {

    @Value("${biotrack.ai-service.url}")
    private String aiServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public Map<String, Object> enrollFace(Long userId, byte[] imageBytes) {
        String url = aiServiceUrl + "/face/enroll";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("user_id", userId.toString());
        body.add("file", new ByteArrayResource(imageBytes) {
            @Override
            public String getFilename() {
                return "enrollment_" + userId + ".jpg";
            }
        });

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestEntity, Map.class);
        return response.getBody();
    }

    public Map<String, Object> verifyFace(String faceEmbeddingJson, byte[] currentFrameBytes) {
        String url = aiServiceUrl + "/face/verify";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("face_embedding", faceEmbeddingJson);
        body.add("file", new ByteArrayResource(currentFrameBytes) {
            @Override
            public String getFilename() {
                return "verification_attempt.jpg";
            }
        });

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestEntity, Map.class);
        return response.getBody();
    }

    public Map<String, Object> enrollVoice(Long userId, byte[] audioBytes) {
        String url = aiServiceUrl + "/voice/enroll";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("user_id", userId.toString());
        body.add("file", new ByteArrayResource(audioBytes) {
            @Override
            public String getFilename() {
                return "enrollment_" + userId + ".wav";
            }
        });

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestEntity, Map.class);
        return response.getBody();
    }

    public Map<String, Object> verifyVoice(String voiceEmbeddingJson, byte[] currentAudioBytes) {
        String url = aiServiceUrl + "/voice/verify";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.MULTIPART_FORM_DATA);

        MultiValueMap<String, Object> body = new LinkedMultiValueMap<>();
        body.add("voice_embedding", voiceEmbeddingJson);
        body.add("file", new ByteArrayResource(currentAudioBytes) {
            @Override
            public String getFilename() {
                return "verification_attempt.wav";
            }
        });

        HttpEntity<MultiValueMap<String, Object>> requestEntity = new HttpEntity<>(body, headers);
        ResponseEntity<Map> response = restTemplate.postForEntity(url, requestEntity, Map.class);
        return response.getBody();
    }
}
