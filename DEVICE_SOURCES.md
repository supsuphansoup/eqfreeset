# 기기 보정값 출처

2026-12-30 기준. `src/lib/device-db.ts`의 `baseEQ`가 어떤 측정에서 왔는지 기록한다.

- **AutoEq**: [AutoEq](https://github.com/jaakkopasanen/AutoEq) `results/`의 해당 경로에 있는 `FixedBandEQ.txt` 값(마지막 결과 갱신 2025-07-20).
- **허락 대기**: AutoEq에 없고 squig.link에 공개 측정이 있는 신제품. 재사용을 허락하는 라이선스를 찾지 못해(2026-12-30 기준) 측정자의 허락을 받을 때까지 모든 밴드를 0 dB로 둔다. 표에는 허락을 구할 측정만 적는다. AutoEq에 있어도 원본이 RTINGS인 값은 RTINGS 약관(개인·비상업 용도, 2차 저작 금지)에 따라 같은 방식으로 0 dB로 두고, AutoEq에 다른 측정자의 값이 있으면 그 값으로 바꾼다(2026-12-31).
- 모든 값은 ±10 dB로 제한한다. AutoEq의 피킹 필터(31.25/16000 Hz)를 앱에서는 32 Hz lowshelf, 16 kHz highshelf로 적용하므로 양 끝 대역은 근사치다.
- 상태: `유지`(값 변경 없음), `갱신`(같은 기기의 `GraphicEQ` 추출값·추정값을 교체), `교체`(다른 기기·다른 모드의 값이거나 원본이 확인되지 않아 올바른 측정으로 교체), `추가`, `측정 없음`(이용할 수 있는 공개 측정을 구하지 못해 모든 밴드를 0 dB로 두고 화면에 표시. 측정을 구하면 `unmeasured`를 지우고 값을 넣는다), `허락 대기`(위 설명 참고).

| ID | 브랜드 | 기기 | 출처 | 측정 | 타깃 | 상태 |
|---|---|---|---|---|---|---|
| `apple-airpods-pro-3` | Apple | AirPods Pro 3 | 없음 | earphonesarchive.squig.link · Apple AirPods Pro 3 (ANC - vol-4) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `apple-airpods-5` | Apple | AirPods 5 | 없음 | sai.squig.link · Apple Airpods 5 (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `apple-airpods-max-2` | Apple | AirPods Max 2 | 없음 | earphonesarchive.squig.link/headphones · Apple AirPods Max 2 (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `apple-airpods-4-anc` | Apple | AirPods 4 ANC | AutoEq | Regan Cipher/earbud/Apple AirPods 4 (ANC on) | AutoEq FixedBandEQ | 교체 |
| `apple-airpods-4` | Apple | AirPods 4 | 없음 | Rtings/Bruel & Kjaer 5128 earbud/Apple AirPods 4 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `apple-airpods-pro-2nd-gen` | Apple | AirPods Pro (2nd gen) | AutoEq | Filk/in-ear/Apple Airpods Pro 2 | AutoEq FixedBandEQ | 유지 |
| `apple-airpods-pro-1st-gen` | Apple | AirPods Pro (1st gen) | AutoEq | Super Review/in-ear/Apple AirPods Pro | AutoEq FixedBandEQ | 유지 |
| `apple-airpods-3rd-gen` | Apple | AirPods (3rd gen) | AutoEq | Super Review/earbud/Apple AirPods 3 | AutoEq FixedBandEQ | 유지 |
| `apple-airpods-2nd-gen` | Apple | AirPods (2nd gen) | AutoEq | Super Review/earbud/Apple AirPods 2 | AutoEq FixedBandEQ | 유지 |
| `apple-airpods-max` | Apple | AirPods Max | AutoEq | crinacle/GRAS 43AG-7 over-ear/Apple AirPods Max | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds-on` | Samsung | Galaxy Buds On | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `samsung-galaxy-buds3-fe` | Samsung | Galaxy Buds3 FE | 없음 | earphonesarchive.squig.link · Samsung Galaxy Buds3 FE (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `samsung-galaxy-buds-core` | Samsung | Galaxy Buds Core | 없음 | musicafe.squig.link · Smsng Glx Buds Core ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `samsung-galaxy-buds4-pro` | Samsung | Galaxy Buds4 Pro | 없음 | dhrme.squig.link · Sam GBP4 ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `samsung-galaxy-buds4` | Samsung | Galaxy Buds4 | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `samsung-galaxy-buds3-pro` | Samsung | Galaxy Buds3 Pro | AutoEq | DHRME/in-ear/Samsung Galaxy Buds3 Pro | AutoEq FixedBandEQ | 교체 |
| `samsung-galaxy-buds3` | Samsung | Galaxy Buds3 | AutoEq | Regan Cipher/earbud/Samsung Galaxy Buds 3 (ANC on) | AutoEq FixedBandEQ | 교체 |
| `samsung-galaxy-buds2-pro` | Samsung | Galaxy Buds2 Pro | AutoEq | crinacle/711 in-ear/Samsung Galaxy Buds2 Pro | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds2` | Samsung | Galaxy Buds2 | AutoEq | crinacle/711 in-ear/Samsung Galaxy Buds2 | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds-fe` | Samsung | Galaxy Buds FE | AutoEq | DHRME/in-ear/Samsung Galaxy Buds FE | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds-pro` | Samsung | Galaxy Buds Pro | AutoEq | crinacle/711 in-ear/Samsung Galaxy Buds Pro | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds-live` | Samsung | Galaxy Buds Live | AutoEq | HypetheSonics/earbud/Samsung Galaxy Buds Live | AutoEq FixedBandEQ | 갱신 |
| `samsung-akg-n400` | Samsung | AKG N400 | AutoEq | crinacle/711 in-ear/AKG N400 | AutoEq FixedBandEQ | 갱신 |
| `samsung-galaxy-buds-plus` | Samsung | Galaxy Buds+ | AutoEq | crinacle/711 in-ear/Samsung Galaxy Buds Plus | AutoEq FixedBandEQ | 유지 |
| `sony-wf-1000xm6` | Sony | WF-1000XM6 | 없음 | boizoff.squig.link · WF-1000xm6 (ANC ON, EQ OFF) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wf-c710n` | Sony | WF-C710N | 없음 | dhrme.squig.link · WFC710N ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wf-1000xm3` | Sony | WF-1000XM3 | AutoEq | oratory1990/in-ear/Sony WF-1000XM3 | AutoEq FixedBandEQ | 추가 |
| `sony-wh-ch530` | Sony | WH-CH530 | 없음 | kuulokenurkka.squig.link · WH-CH530 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wh-1000xm6` | Sony | WH-1000XM6 | AutoEq | Kuulokenurkka/over-ear/Sony WH-1000XM6 | AutoEq FixedBandEQ | 유지 |
| `sony-wf-1000xm5` | Sony | WF-1000XM5 | AutoEq | DHRME/in-ear/Sony WF-1000XM5 | AutoEq FixedBandEQ | 갱신 |
| `sony-wh-1000xm5` | Sony | WH-1000XM5 | AutoEq | oratory1990/over-ear/Sony WH-1000XM5 | AutoEq FixedBandEQ | 갱신 |
| `sony-wf-1000xm4` | Sony | WF-1000XM4 | AutoEq | Auriculares Argentina/in-ear/Sony WF-1000XM4 | AutoEq FixedBandEQ | 갱신 |
| `sony-wh-1000xm4` | Sony | WH-1000XM4 | AutoEq | crinacle/GRAS 43AG-7 over-ear/Sony WH-1000XM4 | AutoEq FixedBandEQ | 갱신 |
| `sony-linkbuds-fit` | Sony | LinkBuds Fit | AutoEq | DHRME/in-ear/Sony LinkBuds Fit | AutoEq FixedBandEQ | 유지 |
| `sony-linkbuds-s` | Sony | LinkBuds S | AutoEq | DHRME/in-ear/Sony LinkBuds S (ANC on) | AutoEq FixedBandEQ | 교체 |
| `sony-linkbuds` | Sony | LinkBuds | 없음 | Rtings/HMS II.3 earbud/Sony LinkBuds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wh-ult-wear` | Sony | ULT Wear (WH-ULT900N) | AutoEq | Kuulokenurkka/over-ear/Sony ULT WEAR | AutoEq FixedBandEQ | 유지 |
| `sony-wh-ch720n` | Sony | WH-CH720N | 없음 | Rtings/Bruel & Kjaer 5128 over-ear/Sony WH-CH720N (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wh-ch520` | Sony | WH-CH520 | 없음 | Rtings/HMS II.3 over-ear/Sony WH-CH520 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wf-c700n` | Sony | WF-C700N | 없음 | Rtings/HMS II.3 in-ear/Sony WF-C700N (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wf-c500` | Sony | WF-C500 | AutoEq | Kazi/in-ear/Sony WF-C500 | AutoEq FixedBandEQ | 갱신 |
| `sony-wh-xb910n` | Sony | WH-XB910N | 없음 | Rtings/Bruel & Kjaer 5128 over-ear/Sony WH-XB910N (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-inzone-buds` | Sony | INZONE Buds | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/Sony INZONE Buds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sony-wh-1000xm3` | Sony | WH-1000XM3 | AutoEq | Kuulokenurkka/over-ear/Sony WH-1000XM3 (ANC on) | AutoEq FixedBandEQ | 교체 |
| `bose-quietcomfort-headphones-2nd-gen` | Bose | QuietComfort Headphones (2nd gen) | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `bose-quietcomfort-ultra-earbuds-2nd-gen` | Bose | QuietComfort Ultra Earbuds (2nd gen) | 없음 | dhrme.squig.link · Bose QC Ultra 2 ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `bose-quietcomfort-ultra-headphones-2nd-gen` | Bose | QuietComfort Ultra Headphones (2nd gen) | 없음 | earphonesarchive.squig.link/headphones · Bose QC Ultra Headphones (2nd Gen) (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `bose-quietcomfort-earbuds-2024` | Bose | QuietComfort Earbuds (2024) | AutoEq | DHRME/in-ear/Bose QuietComfort EarBuds 2024 | AutoEq FixedBandEQ | 유지 |
| `bose-ultra-open-earbuds` | Bose | Ultra Open Earbuds | 없음 | Rtings/Bruel & Kjaer 5128 earbud/Bose Ultra Open Earbuds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `bose-quietcomfort-ultra-earbuds` | Bose | QuietComfort Ultra Earbuds | AutoEq | DHRME/in-ear/Bose QuietComfort Ultra Earbuds | AutoEq FixedBandEQ | 갱신 |
| `bose-quietcomfort-ultra-headphones` | Bose | QuietComfort Ultra Headphones | AutoEq | HypetheSonics/over-ear/Bose QuietComfort Ultra Headphones | AutoEq FixedBandEQ | 갱신 |
| `bose-quietcomfort-earbuds-ii` | Bose | QuietComfort Earbuds II | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/Bose QuietComfort Earbuds II (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `bose-quietcomfort-earbuds` | Bose | QuietComfort Earbuds | 없음 | Rtings/HMS II.3 in-ear/Bose QuietComfort Earbuds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `bose-quietcomfort-45` | Bose | QuietComfort 45 | AutoEq | Filk/over-ear/Bose QuietComfort 45 (ANC on) | AutoEq FixedBandEQ | 갱신 |
| `bose-quietcomfort-headphones` | Bose | QuietComfort Headphones | AutoEq | HypetheSonics/over-ear/Bose QuietComfort | AutoEq FixedBandEQ | 유지 |
| `bose-nc-700` | Bose | Noise Cancelling Headphones 700 | AutoEq | crinacle/GRAS 43AG-7 over-ear/Bose Noise Cancelling Headphones 700 | AutoEq FixedBandEQ | 갱신 |
| `bose-qc-35-ii` | Bose | QuietComfort 35 II | AutoEq | crinacle/GRAS 43AG-7 over-ear/Bose QuietComfort 35 II | AutoEq FixedBandEQ | 갱신 |
| `bose-sport-earbuds` | Bose | Sport Earbuds | 없음 | Rtings/HMS II.3 in-ear/Bose Sport Earbuds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sennheiser-mtw-5` | Sennheiser | Momentum True Wireless 5 | 없음 | dhrme.squig.link · SMTW5 ANC Neutral (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sennheiser-momentum-5` | Sennheiser | Momentum 5 Wireless | 없음 | earphonesarchive.squig.link/headphones · Sennheiser Momentum 5 (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sennheiser-hdb-630` | Sennheiser | HDB 630 | 없음 | kuulokenurkka.squig.link · HDB 630 (ANC ON) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sennheiser-accentum-true-wireless` | Sennheiser | Accentum True Wireless | AutoEq | DHRME/in-ear/Sennheiser Accentum TWS | AutoEq FixedBandEQ | 유지 |
| `sennheiser-mtw-4` | Sennheiser | Momentum True Wireless 4 | AutoEq | oratory1990/in-ear/Sennheiser MOMENTUM True Wireless 4 | AutoEq FixedBandEQ | 교체 |
| `sennheiser-momentum-4` | Sennheiser | Momentum 4 Wireless | AutoEq | crinacle/GRAS 43AG-7 over-ear/Sennheiser Momentum 4 Wireless | AutoEq FixedBandEQ | 갱신 |
| `sennheiser-mtw-3` | Sennheiser | Momentum True Wireless 3 | AutoEq | oratory1990/in-ear/Sennheiser Momentum True Wireless 3 | AutoEq FixedBandEQ | 교체 |
| `sennheiser-accentum-plus` | Sennheiser | Accentum Plus | AutoEq | oratory1990/over-ear/Sennheiser ACCENTUM Plus | AutoEq FixedBandEQ | 갱신 |
| `sennheiser-accentum` | Sennheiser | Accentum Wireless | AutoEq | Filk/over-ear/Sennheiser ACCENTUM | AutoEq FixedBandEQ | 유지 |
| `sennheiser-mtw-2` | Sennheiser | Momentum True Wireless 2 | AutoEq | oratory1990/in-ear/Sennheiser Momentum True Wireless 2 | AutoEq FixedBandEQ | 교체 |
| `sennheiser-cx-plus` | Sennheiser | CX Plus True Wireless | AutoEq | DHRME/in-ear/Sennheiser CX Plus True Wireless | AutoEq FixedBandEQ | 갱신 |
| `sennheiser-hd-450bt` | Sennheiser | HD 450BT | AutoEq | oratory1990/over-ear/Sennheiser HD 450BT | AutoEq FixedBandEQ | 교체 |
| `jbl-wave-beam-3` | JBL | Wave Beam 3 | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `jbl-tour-one-m3` | JBL | Tour One M3 | 없음 | kuulokenurkka.squig.link · Tour One M3 (Maximum ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-live-beam-3` | JBL | Live Beam 3 | 없음 | kr0mka.squig.link · live beam 3 anc (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-live-770nc` | JBL | Live 770NC | AutoEq | Filk/over-ear/JBL Live 770NC (ANC on) | AutoEq FixedBandEQ | 추가 |
| `jbl-tune-flex` | JBL | Tune Flex | AutoEq | Filk/in-ear/JBL Tune Flex | AutoEq FixedBandEQ | 추가 |
| `jbl-live-780nc` | JBL | Live 780NC | 없음 | kuulokenurkka.squig.link · Live 780NC (Maximum ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-tune-530bt` | JBL | Tune 530BT | 없음 | kuulokenurkka.squig.link · Tune 530BT (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-endurance-peak-4` | JBL | Endurance Peak 4 | 없음 | dhrme.squig.link · JBL EndPeak 4 Def ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-tune-770nc` | JBL | Tune 770NC | AutoEq | Kuulokenurkka/over-ear/JBL Tune 770NC (ANC on) | AutoEq FixedBandEQ | 교체 |
| `jbl-tour-pro-3` | JBL | Tour Pro 3 | AutoEq | Filk/in-ear/JBL Tour Pro 3 (ANC on) | AutoEq FixedBandEQ | 유지 |
| `jbl-tour-pro-2` | JBL | Tour Pro 2 | AutoEq | Kazi/in-ear/JBL Tour Pro 2 | AutoEq FixedBandEQ | 갱신 |
| `jbl-tour-one-m2` | JBL | Tour One M2 | AutoEq | Filk/over-ear/JBL Tour One M2 (ANC on) | AutoEq FixedBandEQ | 갱신 |
| `jbl-live-pro-2` | JBL | Live Pro 2 | 없음 | Rtings/HMS II.3 in-ear/JBL Live Pro 2 TWS (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-live-free-nc-plus` | JBL | Live Free NC+ TWS | 없음 | Rtings/HMS II.3 in-ear/JBL Live Free NC+ TWS (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-tune-230nc` | JBL | Tune 230NC | 없음 | Rtings/HMS II.3 in-ear/JBL Tune 230NC TWS (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-tune-130nc` | JBL | Tune 130NC | 없음 | Rtings/HMS II.3 in-ear/JBL Tune 130NC TWS (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-wave-beam` | JBL | Wave Beam | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/JBL Vibe Beam (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-wave-buds` | JBL | Wave Buds | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/JBL Vibe Buds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jbl-endurance-peak-3` | JBL | Endurance Peak 3 | 없음 | Rtings/HMS II.3 in-ear/JBL Endurance Peak 3 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `beats-360` | Beats | Beats 360 | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `beats-powerbeats-pro-2` | Beats | Powerbeats Pro 2 | AutoEq | DHRME/in-ear/Beats PowerBeats Pro 2 | AutoEq FixedBandEQ | 유지 |
| `beats-studio-pro` | Beats | Studio Pro | 없음 | Rtings/Bruel & Kjaer 5128 over-ear/Beats Studio Pro (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `beats-studio-buds-plus` | Beats | Studio Buds+ | AutoEq | Kazi/in-ear/Beats Studio Buds + | AutoEq FixedBandEQ | 교체 |
| `beats-studio-buds` | Beats | Studio Buds | AutoEq | oratory1990/in-ear/Beats Studio Buds | AutoEq FixedBandEQ | 유지 |
| `beats-fit-pro` | Beats | Fit Pro | 없음 | Rtings/HMS II.3 in-ear/Beats Fit Pro (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `beats-powerbeats-pro` | Beats | Powerbeats Pro | AutoEq | oratory1990/in-ear/Beats Powerbeats Pro | AutoEq FixedBandEQ | 교체 |
| `beats-solo-4` | Beats | Solo 4 | 없음 | Rtings/Bruel & Kjaer 5128 over-ear/Beats Solo 4 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `beats-solo-buds` | Beats | Solo Buds | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/Beats Solo Buds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundcore-liberty-5-pro` | Soundcore | Liberty 5 Pro | 없음 | dhrme.squig.link · sc l5p ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundcore-liberty-5` | Soundcore | Liberty 5 | 없음 | dhrme.squig.link · SC L5 ANC SSig (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundcore-liberty-5-pro-max` | Soundcore | Liberty 5 Pro Max | 없음 | dhrme.squig.link · sc l5pm ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundcore-liberty-4-pro` | Soundcore | Liberty 4 Pro | AutoEq | DHRME/in-ear/Anker Liberty 4 Pro | AutoEq FixedBandEQ | 유지 |
| `soundcore-liberty-4-nc` | Soundcore | Liberty 4 NC | AutoEq | DHRME/in-ear/Anker Soundcore Liberty 4 NC | AutoEq FixedBandEQ | 갱신 |
| `soundcore-liberty-4` | Soundcore | Liberty 4 | 없음 | Rtings/HMS II.3 in-ear/Anker Soundcore Liberty 4 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundcore-liberty-3-pro` | Soundcore | Liberty 3 Pro | AutoEq | Harpo/in-ear/Anker Soundcore Liberty 3 Pro | AutoEq FixedBandEQ | 갱신 |
| `soundcore-space-a40` | Soundcore | Space A40 | AutoEq | Regan Cipher/in-ear/Anker Soundcore Space A40 | AutoEq FixedBandEQ | 갱신 |
| `soundcore-space-one` | Soundcore | Space One | AutoEq | oratory1990/over-ear/Anker Soundcore Space One | AutoEq FixedBandEQ | 갱신 |
| `soundcore-space-q45` | Soundcore | Space Q45 | AutoEq | oratory1990/over-ear/Anker Soundcore Space Q45 (ANC on) | AutoEq FixedBandEQ | 교체 |
| `soundcore-life-q30` | Soundcore | Life Q30 | AutoEq | Kuulokenurkka/over-ear/Anker Soundcore Life Q30 | AutoEq FixedBandEQ | 갱신 |
| `soundcore-life-p3` | Soundcore | Life P3 | 없음 | Rtings/HMS II.3 in-ear/Anker Soundcore Life P3 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jabra-elite-10-gen-2` | Jabra | Elite 10 Gen 2 | AutoEq | DHRME/in-ear/Jabra Elite 10 Gen 2 | AutoEq FixedBandEQ | 갱신 |
| `jabra-elite-8-active-gen-2` | Jabra | Elite 8 Active Gen 2 | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/Jabra Elite 8 Active Gen 2 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jabra-elite-10` | Jabra | Elite 10 | AutoEq | DHRME/in-ear/Jabra Elite 10 | AutoEq FixedBandEQ | 갱신 |
| `jabra-elite-8-active` | Jabra | Elite 8 Active | AutoEq | DHRME/in-ear/Jabra Elite 8 Active | AutoEq FixedBandEQ | 갱신 |
| `jabra-elite-7-pro` | Jabra | Elite 7 Pro | AutoEq | oratory1990/in-ear/Jabra Elite 7 Pro | AutoEq FixedBandEQ | 갱신 |
| `jabra-elite-7-active` | Jabra | Elite 7 Active | 없음 | Rtings/HMS II.3 in-ear/Jabra Elite 7 Active (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `jabra-elite-5` | Jabra | Elite 5 | AutoEq | DHRME/in-ear/Jabra Elite 5 | AutoEq FixedBandEQ | 갱신 |
| `jabra-elite-4-active` | Jabra | Elite 4 Active | 없음 | Rtings/HMS II.3 in-ear/Jabra Elite 4 Active (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `nothing-headphone-a` | Nothing | Headphone (a) | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `nothing-headphone-1` | Nothing | Headphone (1) | 없음 | kuulokenurkka.squig.link · Headphone (1) (ANC ON & Bluetooth) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `nothing-ear-3` | Nothing | Ear (3) | 없음 | dhrme.squig.link · NE3 ANC BalEQ (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `nothing-ear-open` | Nothing | Ear (open) | 없음 | earphonesarchive.squig.link · Nothing Ear (open) (Balance EQ) (vol 11 - 80dB@500Hz) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `cmf-headphone-pro` | Nothing | CMF Headphone Pro | 없음 | kuulokenurkka.squig.link · Headphone Pro (ANC MAX / Pop Preset) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `cmf-buds-2-plus` | Nothing | CMF Buds 2 Plus | AutoEq | Regan Cipher/in-ear/CMF by Nothing Buds 2 Plus (ANC on, pop) | AutoEq FixedBandEQ | 추가 |
| `cmf-buds-pro-2` | Nothing | CMF Buds Pro 2 | 없음 | Rtings/Bruel & Kjaer 5128 in-ear/CMF by Nothing Buds Pro 2 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `nothing-ear-2024` | Nothing | Ear (2024) | AutoEq | DHRME/in-ear/Nothing ear | AutoEq FixedBandEQ | 유지 |
| `nothing-ear-a` | Nothing | Ear (a) | AutoEq | DHRME/in-ear/Nothing ear (a) | AutoEq FixedBandEQ | 유지 |
| `nothing-ear-2` | Nothing | Ear (2) | AutoEq | Super Review/in-ear/Nothing ear (2) | AutoEq FixedBandEQ | 유지 |
| `nothing-ear-1` | Nothing | Ear (1) | AutoEq | DHRME/in-ear/Nothing ear (1) | AutoEq FixedBandEQ | 유지 |
| `xiaomi-buds-5-pro` | Xiaomi/Redmi | Xiaomi Buds 5 Pro | 없음 | boizoff.squig.link · Buds 5 Pro (ANC ON, EQ Harman AudioEFX) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `redmi-buds-8-lite` | Xiaomi/Redmi | Redmi Buds 8 Lite | 없음 | squig.link/lab/fernandagunsan · Redmi Buds 8 Lite (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `redmi-buds-6-pro` | Xiaomi/Redmi | Redmi Buds 6 Pro | AutoEq | Regan Cipher/in-ear/Redmi Buds 6 Pro (ANC on) | AutoEq FixedBandEQ | 유지 |
| `xiaomi-buds-basic-2` | Xiaomi/Redmi | Mi True Wireless Basic 2 | AutoEq | Super Review/in-ear/Xiaomi Mi True Wireless Earbuds Basic 2 | AutoEq FixedBandEQ | 유지 |
| `qcy-melobuds-n70` | QCY | MeloBuds N70 | 없음 | regancipher.squig.link · QCY N70 ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `qcy-melobuds-n50` | QCY | MeloBuds N50 | 없음 | musicafe.squig.link · QCY Melobuds N50 ANC ON (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `qcy-melobuds-n20-pro` | QCY | MeloBuds N20 Pro | 없음 | squig.link/lab/fernandagunsan · QCY Melobuds N20 Pro ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `qcy-ht10-ailybuds-pro-plus` | QCY | AilyBuds Pro+ (HT10) | AutoEq | Regan Cipher/in-ear/QCY HT10 AilyBuds Pro+ (ANC on) | AutoEq FixedBandEQ | 유지 |
| `qcy-t13` | QCY | T13 | AutoEq | Regan Cipher/in-ear/QCY T13 | AutoEq FixedBandEQ | 유지 |
| `qcy-t13-anc` | QCY | T13 ANC | AutoEq | Filk/in-ear/QCY T13 ANC2 (ANC on) | AutoEq FixedBandEQ | 유지 |
| `qcy-melobuds-pro` | QCY | MeloBuds Pro | AutoEq | DHRME/in-ear/QCY MeloBuds Pro | AutoEq FixedBandEQ | 유지 |
| `qcy-ht05` | QCY | MeloBuds ANC (HT05) | AutoEq | Regan Cipher/in-ear/QCY HT05 Melobuds | AutoEq FixedBandEQ | 유지 |
| `qcy-ht07` | QCY | ArcBuds (HT07) | AutoEq | Regan Cipher/in-ear/QCY HT07 Arcbuds | AutoEq FixedBandEQ | 유지 |
| `qcy-t18` | QCY | T18 | AutoEq | Harpo/in-ear/QCY T18 | AutoEq FixedBandEQ | 유지 |
| `qcy-t20` | QCY | T20 | AutoEq | Regan Cipher/in-ear/QCY T20 | AutoEq FixedBandEQ | 유지 |
| `huawei-freebuds-pro-5` | Huawei | FreeBuds Pro 5 | 없음 | boizoff.squig.link · FreeBuds 5 Pro (ANC Ultra, EQ Balanced) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `huawei-freebuds-7i` | Huawei | FreeBuds 7i | 없음 | squig.link/lab/fernandagunsan · Huawei Freebuds 7i (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `huawei-freeclip-2` | Huawei | FreeClip 2 | 없음 | foxtoldmeso.squig.link · HUAWEI Freeclip 2 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `huawei-freebuds-pro-4` | Huawei | FreeBuds Pro 4 | AutoEq | Regan Cipher/in-ear/Huawei FreeBuds Pro 4 (ANC on) | AutoEq FixedBandEQ | 유지 |
| `huawei-freebuds-pro-3` | Huawei | FreeBuds Pro 3 | AutoEq | DHRME/in-ear/Huawei Free Buds Pro 3 (ANC max) | AutoEq FixedBandEQ | 유지 |
| `huawei-freebuds-pro-2` | Huawei | FreeBuds Pro 2 | AutoEq | Harpo/in-ear/Huawei Freebuds Pro 2 | AutoEq FixedBandEQ | 갱신 |
| `huawei-freebuds-5` | Huawei | FreeBuds 5 | AutoEq | Regan Cipher/earbud/Huawei Freebuds 5 | AutoEq FixedBandEQ | 유지 |
| `huawei-freebuds-5i` | Huawei | FreeBuds 5i | AutoEq | kr0mka/in-ear/Huawei Freebuds 5i (ANC on) | AutoEq FixedBandEQ | 교체 |
| `oneplus-buds-4` | OnePlus | Buds 4 | 없음 | dhrme.squig.link · OPB4 ANC Bal (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `oneplus-buds-pro-3` | OnePlus | Buds Pro 3 | 없음 | dhrme.squig.link · OPBuds3Pro ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `oneplus-buds-pro` | OnePlus | Buds Pro | AutoEq | Regan Cipher/in-ear/OnePlus Buds Pro | AutoEq FixedBandEQ | 유지 |
| `oneplus-buds-pro-2` | OnePlus | Buds Pro 2 | 없음 | Rtings/HMS II.3 in-ear/OnePlus Buds Pro 2 (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `oneplus-buds-3` | OnePlus | Buds 3 | AutoEq | DHRME/in-ear/OnePlus Buds 3 | AutoEq FixedBandEQ | 교체 |
| `oneplus-buds` | OnePlus | Buds | 없음 | Rtings/HMS II.3 in-ear/OnePlus Buds (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `google-pixel-buds-a-series` | Google | Pixel Buds A-Series | 없음 | Rtings/HMS II.3 in-ear/Google Pixel Buds A-Series (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `google-pixel-buds-pro-2` | Google | Pixel Buds Pro 2 | AutoEq | DHRME/in-ear/Google Pixel Buds Pro 2 | AutoEq FixedBandEQ | 유지 |
| `google-pixel-buds-pro` | Google | Pixel Buds Pro | AutoEq | HypetheSonics/GRAS RA0045 in-ear/Google Pixel Buds Pro | AutoEq FixedBandEQ | 교체 |
| `technics-eah-a1000` | Technics | EAH-A1000 | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `technics-eah-az100` | Technics | EAH-AZ100 | AutoEq | DHRME/in-ear/Technics EAH-AZ100 | AutoEq FixedBandEQ | 추가 |
| `technics-eah-az80` | Technics | EAH-AZ80 | AutoEq | DHRME/in-ear/Technics EAH-AZ80 | AutoEq FixedBandEQ | 추가 |
| `bw-px7-s3` | Bowers & Wilkins | Px7 S3 | AutoEq | Kuulokenurkka/over-ear/Bowers & Wilkins PX7 S3 (ANC on, position 1) | AutoEq FixedBandEQ | 추가 |
| `bw-px7-s2e` | Bowers & Wilkins | Px7 S2e | AutoEq | Kuulokenurkka/over-ear/Bowers & Wilkins Px7 S2e (ANC on) | AutoEq FixedBandEQ | 추가 |
| `bw-px8` | Bowers & Wilkins | Px8 | AutoEq | oratory1990/over-ear/Bowers & Wilkins Px8 | AutoEq FixedBandEQ | 추가 |
| `bw-pi8` | Bowers & Wilkins | Pi8 | AutoEq | DHRME/in-ear/Bowers & Wilkins Pi8 | AutoEq FixedBandEQ | 추가 |
| `bw-px8-s2` | Bowers & Wilkins | Px8 S2 | 없음 | kuulokenurkka.squig.link · PX8 S2 (ANC ON) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `sonos-ace` | Sonos | Ace | AutoEq | Kuulokenurkka/over-ear/Sonos Ace (ANC on) | AutoEq FixedBandEQ | 추가 |
| `edifier-neobuds-pro-2` | Edifier | NeoBuds Pro 2 | AutoEq | DHRME/in-ear/Edifier NeoBuds Pro 2 (ANC high, classic EQ) | AutoEq FixedBandEQ | 추가 |
| `edifier-w820nb-plus` | Edifier | W820NB Plus | AutoEq | Regan Cipher/over-ear/Edifier W820NB Plus (ANC on) | AutoEq FixedBandEQ | 추가 |
| `earfun-air-pro-5` | EarFun | Air Pro 5 | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `earfun-air-pro-4` | EarFun | Air Pro 4 | AutoEq | Regan Cipher/in-ear/EarFun Air Pro 4 (ANC on) | AutoEq FixedBandEQ | 추가 |
| `moondrop-space-travel-2` | Moondrop | Space Travel 2 | AutoEq | Regan Cipher/in-ear/Moondrop Space Travel 2 (ANC on) | AutoEq FixedBandEQ | 추가 |
| `moondrop-space-travel` | Moondrop | Space Travel | AutoEq | DHRME/in-ear/Moondrop Space Travel (reference mode) | AutoEq FixedBandEQ | 추가 |
| `lg-xboom-buds-plus` | LG | xboom Buds Plus | 없음 | 이용할 수 있는 공개 측정이 없어 0 dB로 둠 | - | 측정 없음 |
| `lg-xboom-buds` | LG | xboom Buds | 없음 | earphonesarchive.squig.link · LG xboom Buds (ANC - Natural EQ) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundpeats-air5-pro-plus` | SoundPEATS | Air5 Pro+ | 없음 | regancipher.squig.link · Soundpeats Air5 Pro Plus A (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `soundpeats-capsule3-pro-plus` | SoundPEATS | Capsule3 Pro+ | 없음 | regancipher.squig.link · Cap ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `realme-buds-air7-pro` | Realme | Buds Air7 Pro | 없음 | regancipher.squig.link · Realme Buds Air 7 Pro ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `denon-ah-c840ncw` | Denon | AH-C840NCW | 없음 | earphonesarchive.squig.link · Denon AH-C840NCW (ANC) (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
| `motorola-moto-buds-2` | Motorola | Moto Buds 2 | 없음 | musicafe.squig.link · Motorola Buds 2 ANC (이용 허락 전이라 0 dB로 둠) | - | 허락 대기 |
