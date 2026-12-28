package com.gtp.domain.lostark.api.dto.armory;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;

import java.util.List;

@Getter
@JsonIgnoreProperties(ignoreUnknown = true)
public class ArmoryArkPassive {

    @JsonProperty("Title")
    private String title;

    @JsonProperty("Styles")
    private List<ArkPassiveCombatStyle> styles;

    @JsonProperty("Stats")
    private List<ArkPassiveCombatStat> stats;
}
