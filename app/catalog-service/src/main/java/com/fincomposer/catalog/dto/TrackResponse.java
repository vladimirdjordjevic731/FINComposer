package com.fincomposer.catalog.dto;

import java.util.List;

import com.fincomposer.catalog.entity.Artist;
import com.fincomposer.catalog.entity.Genre;
import com.fincomposer.catalog.entity.Track;

public record TrackResponse(
        Long id,
        String title,
        Integer durationSeconds,
        String album,
        List<String> artists,
        List<String> genres) {

    public static TrackResponse from(Track track) {
        return new TrackResponse(
                track.getId(),
                track.getTitle(),
                track.getDurationSeconds(),
                track.getAlbum() != null ? track.getAlbum().getTitle() : null,
                track.getArtists().stream().map(Artist::getName).sorted().toList(),
                track.getGenres().stream().map(Genre::getName).sorted().toList());
    }
}