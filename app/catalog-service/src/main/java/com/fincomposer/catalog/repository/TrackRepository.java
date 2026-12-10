package com.fincomposer.catalog.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fincomposer.catalog.entity.Track;

public interface TrackRepository extends JpaRepository<Track, Long> {
}