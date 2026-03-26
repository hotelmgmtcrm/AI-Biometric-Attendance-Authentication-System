package com.biotrack.modules.biometric;

import com.biotrack.core.entities.BiometricData;
import com.biotrack.core.entities.User;
import com.biotrack.core.repositories.BiometricRepository;
import com.biotrack.core.repositories.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.StringRedisTemplate;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@Service
public class BiometricService {

    @Autowired
    private BiometricRepository biometricRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AiIntegrationService aiIntegrationService;

    @Autowired
    private StringRedisTemplate redisTemplate;

    private static final String CACHE_PREFIX = "biometric:";

    @Transactional
    public String enrollFace(Long userId, MultipartFile file) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Call AI Engine
        Map<String, Object> result = aiIntegrationService.enrollFace(userId, file.getBytes());

        if (!"success".equals(result.get("status"))) {
            throw new RuntimeException("AI Enrollment Failed: " + result.get("detail"));
        }

        String embedding = (String) result.get("face_embedding");

        BiometricData biometricData = biometricRepository.findByUserId(userId)
                .orElse(new BiometricData());
        
        biometricData.setUser(user);
        biometricData.setFaceEmbedding(embedding);
        biometricData.setVerified(true);
        biometricRepository.save(biometricData);

        user.setFaceEnrolled(true);
        userRepository.save(user);

        return "Face enrolled successfully for user: " + user.getUsername();
    }

    @Transactional
    public String enrollVoice(Long userId, MultipartFile file) throws IOException {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Call AI Engine
        Map<String, Object> result = aiIntegrationService.enrollVoice(userId, file.getBytes());

        if (!"success".equals(result.get("status"))) {
            throw new RuntimeException("AI Voice Enrollment Failed: " + result.get("detail"));
        }

        String embedding = (String) result.get("voice_embedding");

        BiometricData biometricData = biometricRepository.findByUserId(userId)
                .orElse(new BiometricData());
        
        biometricData.setUser(user);
        biometricData.setVoiceEmbedding(embedding);
        biometricRepository.save(biometricData);

        user.setVoiceEnrolled(true);
        userRepository.save(user);

        return "Voice enrolled successfully for user: " + user.getUsername();
    }

    public Map<String, Object> verifyFace(Long userId, MultipartFile file) throws IOException {
        String cacheKey = CACHE_PREFIX + "face:" + userId;
        String storedEmbedding = redisTemplate.opsForValue().get(cacheKey);

        if (storedEmbedding == null) {
            BiometricData biometricData = biometricRepository.findByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Biometric data not found for user."));
            storedEmbedding = biometricData.getFaceEmbedding();
            redisTemplate.opsForValue().set(cacheKey, storedEmbedding, java.time.Duration.ofHours(24));
        }

        return aiIntegrationService.verifyFace(storedEmbedding, file.getBytes());
    }

    public Map<String, Object> verifyVoice(Long userId, MultipartFile file) throws IOException {
        String cacheKey = CACHE_PREFIX + "voice:" + userId;
        String storedEmbedding = redisTemplate.opsForValue().get(cacheKey);

        if (storedEmbedding == null) {
            BiometricData biometricData = biometricRepository.findByUserId(userId)
                    .orElseThrow(() -> new RuntimeException("Biometric data not found for user."));
            storedEmbedding = biometricData.getVoiceEmbedding();
            redisTemplate.opsForValue().set(cacheKey, storedEmbedding, java.time.Duration.ofHours(24));
        }

        return aiIntegrationService.verifyVoice(storedEmbedding, file.getBytes());
    }
}
