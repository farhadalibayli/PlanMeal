package com.mealplanner.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public class RecipeSearchResponseDTO {

    // List of hits, where each hit contains a recipe object
    @JsonProperty("hits")
    private List<HitDTO> hits;

    // Default constructor
    public RecipeSearchResponseDTO() {
    }
    
    // Getter
    public List<HitDTO> getHits() {
        return hits;
    }

    // Setter
    public void setHits(List<HitDTO> hits) {
        this.hits = hits;
    }
}