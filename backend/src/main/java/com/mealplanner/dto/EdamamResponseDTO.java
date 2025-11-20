package com.mealplanner.dto;

import java.util.List;

public class EdamamResponseDTO {
    // The list of search results
    private List<HitDTO> hits;

    // Constructors
    public EdamamResponseDTO() {}

    // Getters and Setters
    // This resolves the "cannot find symbol method getHits()" error.
    public List<HitDTO> getHits() { return hits; }
    public void setHits(List<HitDTO> hits) { this.hits = hits; }
}