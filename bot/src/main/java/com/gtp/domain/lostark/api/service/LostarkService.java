package com.gtp.domain.lostark.api.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.gtp.domain.lostark.api.dto.armory.*;
import com.gtp.global.exception.CustomException;
import com.gtp.global.exception.ErrorCode;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.jsoup.Connection;
import org.jsoup.Jsoup;
import org.jsoup.nodes.Document;
import org.jsoup.nodes.Element;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;
import org.springframework.http.client.SimpleClientHttpRequestFactory;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.concurrent.CompletableFuture;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
@RequiredArgsConstructor
@Slf4j
public class LostarkService {

    @Value("${lostark.api.key}")
    private String apiKey;

    private static final String BASE_URL = "https://developer-lostark.game.onstove.com";

    private RestTemplate restTemplate() {
        SimpleClientHttpRequestFactory factory = new SimpleClientHttpRequestFactory();
        factory.setConnectTimeout(5_000);
        factory.setReadTimeout(8_000);
        return new RestTemplate(factory);
    }

    private HttpEntity<Void> authEntity() {
        HttpHeaders headers = new HttpHeaders();
        headers.set("Authorization", "bearer " + apiKey);
        headers.setContentType(MediaType.APPLICATION_JSON);
        return new HttpEntity<>(headers);
    }

    public ArmoryProfile getCharacter(String name) {
        try {
            ResponseEntity<ArmoryProfile> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/profiles",
                HttpMethod.GET, authEntity(), ArmoryProfile.class
            );
            return response.getBody();
        } catch (Exception e) {
            log.error("LostArk 프로필 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public List<SkillItem> getSkills(String name) {
        try {
            ResponseEntity<List<SkillItem>> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/combat-skills",
                HttpMethod.GET, authEntity(), new ParameterizedTypeReference<List<SkillItem>>() {}
            );
            return response.getBody() != null ? response.getBody() : new ArrayList<>();
        } catch (Exception e) {
            log.error("LostArk 스킬 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public List<EquipmentItem> getEquipment(String name) {
        try {
            ResponseEntity<List<EquipmentItem>> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/equipment",
                HttpMethod.GET, authEntity(), new ParameterizedTypeReference<List<EquipmentItem>>() {}
            );
            return response.getBody() != null ? response.getBody() : new ArrayList<>();
        } catch (Exception e) {
            log.error("LostArk 장비 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public List<CollectibleItem> getCollectibles(String name) {
        try {
            ResponseEntity<List<CollectibleItem>> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/collectibles",
                HttpMethod.GET, authEntity(), new ParameterizedTypeReference<List<CollectibleItem>>() {}
            );
            return response.getBody() != null ? response.getBody() : new ArrayList<>();
        } catch (Exception e) {
            log.error("LostArk 내실 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public List<SiblingCharacter> getSiblings(String name) {
        try {
            ResponseEntity<List<SiblingCharacter>> response = restTemplate().exchange(
                BASE_URL + "/characters/" + name + "/siblings",
                HttpMethod.GET, authEntity(), new ParameterizedTypeReference<List<SiblingCharacter>>() {}
            );
            return response.getBody() != null ? response.getBody() : new ArrayList<>();
        } catch (Exception e) {
            log.error("LostArk 원정대 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public ArmoryEngraving getEngravings(String name) {
        try {
            ResponseEntity<ArmoryEngraving> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/engravings",
                HttpMethod.GET, authEntity(), ArmoryEngraving.class
            );
            return response.getBody();
        } catch (Exception e) {
            log.error("LostArk 각인 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public ArmoryArkPassive getArkPassive(String name) {
        try {
            ResponseEntity<ArmoryArkPassive> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/arkpassive",
                HttpMethod.GET, authEntity(), ArmoryArkPassive.class
            );
            return response.getBody();
        } catch (Exception e) {
            log.error("LostArk 아크패시브 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public ArmoryArkGrid getArkGrid(String name) {
        try {
            ResponseEntity<ArmoryArkGrid> response = restTemplate().exchange(
                BASE_URL + "/armories/characters/" + name + "/arkgrid",
                HttpMethod.GET, authEntity(), ArmoryArkGrid.class
            );
            return response.getBody();
        } catch (Exception e) {
            log.error("LostArk 아크그리드 조회 오류: {}", e.getMessage());
            throw new CustomException(ErrorCode.LOSTARK_API_ERROR);
        }
    }

    public String getSkillCode(String name) {
        try {
            String encodedName = URLEncoder.encode(name, StandardCharsets.UTF_8);
            String profileUrl = "https://lostark.game.onstove.com/Profile/Character/" + encodedName;
            String ua = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

            Connection.Response getResponse = Jsoup.connect(profileUrl)
                    .userAgent(ua)
                    .method(Connection.Method.GET)
                    .timeout(10_000)
                    .execute();

            Map<String, String> cookies = getResponse.cookies();
            String html = getResponse.body();

            String memberNo = extractScriptVar(html, "_memberNo");
            String worldNo  = extractScriptVar(html, "_worldNo");
            String pcId     = extractScriptVar(html, "_pcId");

            if (memberNo == null || worldNo == null || pcId == null) {
                log.warn("스킬코드 변수 추출 실패 - name={}", name);
                return null;
            }

            Connection.Response postResponse = Jsoup.connect("https://lostark.game.onstove.com/Profile/SkillRecommend")
                    .userAgent(ua)
                    .cookies(cookies)
                    .header("Referer", profileUrl)
                    .header("X-Requested-With", "XMLHttpRequest")
                    .method(Connection.Method.POST)
                    .data("memberNo", memberNo)
                    .data("worldNo", worldNo)
                    .data("pcId", pcId)
                    .ignoreContentType(true)
                    .timeout(10_000)
                    .execute();

            JsonNode json = new ObjectMapper().readTree(postResponse.body());
            JsonNode contentNode = json.get("content");
            if (contentNode == null || contentNode.isNull()) return null;

            Document resultDoc = Jsoup.parse(contentNode.asText());
            Element codeEl = resultDoc.selectFirst(".code");
            return codeEl != null ? codeEl.text().trim() : null;

        } catch (Exception e) {
            log.error("스킬코드 조회 오류: {}", e.getMessage());
            return null;
        }
    }

    public CharacterInfoResponse getCharacterInfo(String name) {
        long total = System.currentTimeMillis();

        CompletableFuture<ArmoryProfile> profileFuture =
            CompletableFuture.supplyAsync(() -> {
                long t = System.currentTimeMillis();
                ArmoryProfile r = getCharacter(name);
                log.info("[TIMING] profile: {}ms", System.currentTimeMillis() - t);
                return r;
            });

        CompletableFuture<ArmoryArkPassive> arkPassiveFuture =
            CompletableFuture.supplyAsync(() -> {
                long t = System.currentTimeMillis();
                try {
                    ArmoryArkPassive r = getArkPassive(name);
                    log.info("[TIMING] arkPassive: {}ms", System.currentTimeMillis() - t);
                    return r;
                } catch (Exception e) {
                    log.warn("[TIMING] arkPassive 실패 {}ms: {}", System.currentTimeMillis() - t, e.getMessage());
                    return null;
                }
            });

        CompletableFuture<ArmoryEngraving> engravingFuture =
            CompletableFuture.supplyAsync(() -> {
                long t = System.currentTimeMillis();
                try {
                    ArmoryEngraving r = getEngravings(name);
                    log.info("[TIMING] engraving: {}ms", System.currentTimeMillis() - t);
                    return r;
                } catch (Exception e) {
                    log.warn("[TIMING] engraving 실패 {}ms: {}", System.currentTimeMillis() - t, e.getMessage());
                    return null;
                }
            });

        CompletableFuture<ArmoryArkGrid> arkGridFuture =
            CompletableFuture.supplyAsync(() -> {
                long t = System.currentTimeMillis();
                try {
                    ArmoryArkGrid r = getArkGrid(name);
                    log.info("[TIMING] arkGrid: {}ms", System.currentTimeMillis() - t);
                    return r;
                } catch (Exception e) {
                    log.warn("[TIMING] arkGrid 실패 {}ms: {}", System.currentTimeMillis() - t, e.getMessage());
                    return null;
                }
            });

        CompletableFuture.allOf(profileFuture, arkPassiveFuture, engravingFuture, arkGridFuture).join();
        log.info("[TIMING] getCharacterInfo 전체: {}ms", System.currentTimeMillis() - total);

        return new CharacterInfoResponse(
            profileFuture.join(),
            arkPassiveFuture.join(),
            engravingFuture.join(),
            arkGridFuture.join()
        );
    }

    private String extractScriptVar(String html, String varName) {
        Pattern p = Pattern.compile("var\\s+" + Pattern.quote(varName) + "\\s*=\\s*['\"]([^'\"]+)['\"]");
        Matcher m = p.matcher(html);
        return m.find() ? m.group(1) : null;
    }
}
