package com.gtp.domain.lostark.api.dto.calendar;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Getter;

import java.util.List;

@Getter
@JsonIgnoreProperties(ignoreUnknown = true)
public class CalendarRewardEntry {
    @JsonProperty("Name")
    private String name;
    @JsonProperty("Grade")
    private String grade;
    @JsonProperty("StartTimes")
    private List<String> startTimes;
}
