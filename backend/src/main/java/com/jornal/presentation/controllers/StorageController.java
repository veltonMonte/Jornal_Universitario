package com.jornal.presentation.controllers;

import com.jornal.infrastructure.storage.ImagemStorage;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/storage")
public class StorageController {

    private final ImagemStorage imagemStorage;

    public StorageController(ImagemStorage imagemStorage) {
        this.imagemStorage = imagemStorage;
    }

    @PostMapping("/upload")
    public ResponseEntity<Map<String, String>> upload(
            @RequestParam("file") MultipartFile file,
            @RequestParam(value = "bucket", defaultValue = "images") String bucket
    ) throws IOException {
        String originalFilename = Optional.ofNullable(file.getOriginalFilename()).orElse("upload.bin");
        String extensao = Optional.ofNullable(originalFilename)
                .filter(name -> name.contains("."))
                .map(name -> name.substring(originalFilename.lastIndexOf('.') + 1))
                .orElse("bin");

        String url = imagemStorage.upload(file.getInputStream(), extensao, bucket);
        return ResponseEntity.ok(Map.of("url", url));
    }
}
