package com.gtp.domain.lostark.api.dto.armory;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;

@Getter
@JsonIgnoreProperties(ignoreUnknown = true)
public class ArkPassiveCombatStyle {

    @JsonProperty("Name")
    private String name;

    @JsonProperty("IsLearned")
    private boolean isLearned;

    @JsonProperty("Tooltip")
    private String tooltip;
}
