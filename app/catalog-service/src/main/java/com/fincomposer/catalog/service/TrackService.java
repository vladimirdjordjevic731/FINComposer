package com.fincomposer.catalog.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fincomposer.catalog.dto.TrackResponse;
import com.fincomposer.catalog.repository.TrackRepository;

@Service
@Transactional(readOnly = true)
public class TrackService {

    private final TrackRepository trackRepository;

    public TrackService(TrackRepository trackRepository) {
        this.trackRepository = trackRepository;
    }

    public Page<TrackResponse> findAll(Pageable pageable) {
        return trackRepository.findAll(pageable).map(TrackResponse::from);
    }
}