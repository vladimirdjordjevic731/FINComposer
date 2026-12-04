package com.fincomposer.catalog.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.Table;
import jakarta.persistence.FetchType;
import jakarta.persistence.ManyToOne;

@Entity
@Table(name = "album")
public class Album {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "title", nullable = false)
    private String title;
    @Column(name = "release_year")
    private Integer releaseYear;
    @Column(name = "cover_key", length = 500)
    private String coverKey;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "artist_id", nullable = false)
    private Artist artist;

    protected Album() {
    }

    public Album(String title, Integer releaseYear, Artist artist) {
        this.title = title;
        this.releaseYear = releaseYear;
        this.artist = artist;
    }

    public Long getId() {
        return id;

    }

    public String getTitle() {
        return title;

    }

    public Integer getReleaseYear() {
        return releaseYear;
    }

    public String getCoverKey() {
        return coverKey;
    }

    public Artist getArtist() {
        return artist;
    }

}
