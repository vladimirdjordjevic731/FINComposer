package com.fincomposer.catalog.controller;

import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fincomposer.catalog.dto.PageResponse;
import com.fincomposer.catalog.dto.TrackResponse;
import com.fincomposer.catalog.service.TrackService;

@RestController
@RequestMapping("/api/tracks")
public class TrackController {

    private final TrackService trackService;

    public TrackController(TrackService trackService) {
        this.trackService = trackService;
    }

    @GetMapping
    public PageResponse<TrackResponse> getTracks(
            @PageableDefault(size = 20, sort = "title") Pageable pageable) {
        return PageResponse.from(trackService.findAll(pageable));
    }
}