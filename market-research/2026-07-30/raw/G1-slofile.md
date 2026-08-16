# G1 — slofile.com 오디언스 발굴 (Stage 0)

**상태: 완료**  
조사일: 2026-07-31  
대상: slofile.com 전 카테고리(29개) × 멤버수 ≥1,000 그룹 **전수**

## 수집 방법 / 진실성

- 접근: `curl` + HTML 직접 파싱 (WebFetch는 목록을 요약·절단해 전수 수집에 부적합 → 1순위 실패로 간주하고 curl로 전환). browsermcp/캡차 상황 없음. HTTP 200, 차단·에러 **0건**.
- 소스 URL 패턴: `https://slofile.com/category/<카테고리>` (2페이지 이상은 `?page=N`). 목록은 멤버수 **내림차순** 정렬이므로, 각 카테고리는 멤버수가 1,000 미만으로 떨어지는 페이지까지 전부 훑고 중단했다(표본 추출 아님).
- 멤버수는 slofile 목록에 표기된 값 그대로다. slofile 자체가 갱신이 느린 디렉토리라 **실제 현재 멤버수와 차이가 있을 수 있다(디렉토리 표기값 기준)**.
- 목록에 멤버수 툴팁이 없는 그룹은 **미측정**으로 표기하고 제외하지 않았다(≥1,000일 가능성이 있어 보수적으로 포함).
- 홈 화면 기준 전체 그룹 수 1,234개. 카테고리는 중복 소속이 있어 카테고리별 합계 ≠ 고유 그룹 수.

## 요약

- 훑은 카테고리: **29 / 29** (모두 성공)
- 그룹을 발견한 카테고리: **29 / 29** (Male 카테고리만 ≥1,000 그룹 1건, 나머지 전부 존재)
- 멤버수 ≥1,000 그룹: 카테고리별 합계 **661건**, 중복 제거 시 **고유 265개 그룹**
- 멤버수 미측정 그룹: **28건** (표에 '미측정' 표기)

## 카테고리별 결과

| 카테고리 | 카테고리 전체 그룹수 | ≥1,000 그룹수 | 최대 멤버수 |
|---|---|---|---|
| Tech | 571 | 148 | 30,935 |
| Programming | 308 | 82 | 25,730 |
| Hardware | 23 | 9 | 15,087 |
| Design | 106 | 24 | 11,026 |
| Business | 272 | 61 | 30,935 |
| Startup | 214 | 38 | 30,935 |
| Marketing | 134 | 33 | 21,995 |
| eCommerce | 43 | 9 | 2,639 |
| Finance | 49 | 9 | 8,551 |
| Crypto | 48 | 7 | 8,551 |
| Music | 28 | 8 | 2,090 |
| Gaming | 46 | 7 | 7,164 |
| Sports | 18 | 2 | 2,083 |
| Entertainment | 51 | 8 | 2,083 |
| Travel | 29 | 3 | 6,908 |
| Work | 117 | 27 | 28,182 |
| Learning | 119 | 25 | 19,886 |
| Science | 38 | 15 | 19,886 |
| Life | 75 | 13 | 17,614 |
| Health | 25 | 5 | 17,614 |
| Food | 13 | 2 | 5,602 |
| Hobby | 52 | 10 | 7,164 |
| Social | 130 | 12 | 21,995 |
| User Community | 250 | 55 | 19,812 |
| Event | 20 | 5 | 2,020 |
| Regional | 109 | 27 | 19,288 |
| Female | 18 | 9 | 6,968 |
| Male | 4 | 1 | - |
| Other | 38 | 7 | 1,286 |

## 카테고리별 ≥1,000 그룹 전체 목록

### Tech — 148개 (카테고리 총 571개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Product School | 30,935 | `/slack/product-school` |
| 2 | MindtheProduct | 28,182 | `/slack/mindtheproduct` |
| 3 | Elixir | 25,730 | `/slack/elixir-lang` |
| 4 | Online Geniuses | 21,995 | `/slack/onlinegeniuses` |
| 5 | Flutter Community | 19,812 | `/slack/fluttercommunity` |
| 6 | Postgres | 19,797 | `/slack/postgresteam` |
| 7 | Lewis C. Lin&#39;s Interview Community | 19,294 | `/slack/pminterview` |
| 8 | NYCTech | 19,288 | `/slack/nyctech` |
| 9 | ZATech | 18,726 | `/slack/zatech` |
| 10 | Techqueria - Latiné In Tech | 18,526 | `/slack/techqueria` |
| 11 | Ruby on Rails Link | 18,017 | `/slack/rubyonrails-link` |
| 12 | Android United | 17,867 | `/slack/android-united` |
| 13 | DCTech | 17,111 | `/slack/dctech` |
| 14 | Data Science Community | 15,973 | `/slack/dscommunity` |
| 15 | Product-Led Alliance | 15,902 | `/slack/productled` |
| 16 | Bot Developer Hangout | 15,618 | `/slack/dev4slack` |
| 17 | The Maintenance Community by UpKeep | 15,087 | `/slack/maintenancecommunity` |
| 18 | WeLearnJS | 13,455 | `/slack/learnjs` |
| 19 | clojurians | 12,609 | `/slack/clojurians` |
| 20 | Generative AI Central | 12,601 | `/slack/gen-ai-central` |
| 21 | Product HQ | 12,492 | `/slack/productmanagerhq` |
| 22 | AndroidChat | 11,823 | `/slack/androidchat` |
| 23 | Designer Hangout | 11,026 | `/slack/userexperiencedesign` |
| 24 | CRO Growth Hacks | 10,910 | `/slack/crohacks` |
| 25 | chaosengineering | 10,430 | `/slack/chaosengineering` |
| 26 | SQL Server Community | 10,090 | `/slack/sqlcommunity` |
| 27 | Papers with Code | 8,779 | `/slack/paperswithcode` |
| 28 | BitcoinMarkets | 8,551 | `/slack/reddit-bitcoinmarkets` |
| 29 | Resources for Humans | 8,232 | `/slack/resourcesforhumans` |
| 30 | PLG | 8,098 | `/slack/productledgrowth` |
| 31 | Startup Chat | 7,894 | `/slack/startupfoundation` |
| 32 | Classiq Community | 7,842 | `/slack/classiq-community` |
| 33 | rust | 7,426 | `/slack/rust-lang` |
| 34 | Women in Tech. | 6,968 | `/slack/womxnintechto` |
| 35 | Web Scrapers | 6,921 | `/slack/webscrapers` |
| 36 | South Florida Tech Community | 6,448 | `/slack/southfloridatech` |
| 37 | #OhanaSlack ☁️ | 6,433 | `/slack/salesforceohana` |
| 38 | Conversa Career | 6,090 | `/slack/conversa-career` |
| 39 | Pro SEO &amp; Link Builders (Backlinks Exchange) | 5,978 | `/slack/seo-backlink` |
| 40 | No Code Founders | 5,844 | `/slack/nocodefounders` |
| 41 | UiPath Community | 5,745 | `/slack/uipathcommunity` |
| 42 | uxguide | 5,647 | `/slack/uxguide` |
| 43 | Product Buds | 5,443 | `/slack/productbuds` |
| 44 | Microsoft Developer Chat | 5,264 | `/slack/msdevchat` |
| 45 | dist-sys | 5,195 | `/slack/dist-sys` |
| 46 | techlondon | 5,152 | `/slack/techlondon` |
| 47 | devsChile | 5,070 | `/slack/devschile` |
| 48 | Datawire OSS | 4,889 | `/slack/datawire-oss` |
| 49 | Founderopedia | 4,850 | `/slack/founderopedia` |
| 50 | Chicago Tech | 4,754 | `/slack/chicago-tech` |
| 51 | BetterUX Community | 4,650 | `/slack/betteruxcommunity` |
| 52 | APIs You Won&#39;t Hate | 4,582 | `/slack/apisyouwonthate` |
| 53 | Learn Slack | 4,467 | `/slack/learn-slack` |
| 54 | Perfect: Server Side Swift | 4,397 | `/slack/perfectswift` |
| 55 | Vulcan | 4,378 | `/slack/vulcanjs` |
| 56 | Communautés Montpellier | 4,237 | `/slack/comm-montpellier` |
| 57 | Seoul Startups | 4,236 | `/slack/seoulstartups` |
| 58 | Micro | 4,228 | `/slack/micro-services` |
| 59 | DSNet - Data Science Network | 4,217 | `/slack/dsnetorg` |
| 60 | TechMasters | 3,917 | `/slack/techmasters` |
| 61 | Akeneo PIM User Group | 3,880 | `/slack/akeneopim-ug` |
| 62 | IoT Geeks | 3,862 | `/slack/edtmeetup` |
| 63 | ケムステSlack | 3,803 | `/slack/chem-station` |
| 64 | DesignZoo | 3,749 | `/slack/design-zoo-co` |
| 65 | AI Accelerator Institute | 3,610 | `/slack/aiecosystem` |
| 66 | Cloud Study Network | 3,591 | `/slack/cloudstudynet` |
| 67 | GDG Istanbul | 3,554 | `/slack/gdgistanbul` |
| 68 | Mockplus | 3,448 | `/slack/mockplus` |
| 69 | Data Discourse | 3,431 | `/slack/experfylabs` |
| 70 | Berlin Techs | 3,381 | `/slack/berlintechs` |
| 71 | R- Team for Data Analysis | 3,362 | `/slack/r-data-team` |
| 72 | AfriSplash Remotely | 3,356 | `/slack/afrisplash` |
| 73 | DEVANZ (Developers of AU &amp; NZ + friends) | 3,350 | `/slack/devanz` |
| 74 | machine learning group | 3,198 | `/slack/machine-group` |
| 75 | Sales Enablement Collective | 3,109 | `/slack/sales-enablement-all` |
| 76 | swiftindia | 3,100 | `/slack/swiftindia` |
| 77 | fintechfolk | 3,070 | `/slack/fintechfolk` |
| 78 | machine learning and artificial intelligence | 3,022 | `/slack/ml-ai` |
| 79 | Marketers Chat | 3,015 | `/slack/marketer` |
| 80 | PHP Chat | 2,986 | `/slack/phpchat` |
| 81 | Finances | 2,983 | `/slack/hexwick` |
| 82 | HRAIZON | 2,975 | `/slack/hraizon` |
| 83 | Shutting Down 12/7 - Join the New Career Commons | 2,938 | `/slack/fka-cc` |
| 84 | coders-tokyo | 2,859 | `/slack/coders-tokyo` |
| 85 | wavesplatform | 2,454 | `/slack/wavesplatform` |
| 86 | Purpose Community | 2,410 | `/slack/purpose-community` |
| 87 | Status | 2,403 | `/slack/status-im` |
| 88 | phpug | 2,283 | `/slack/phpug` |
| 89 | Impact Makers | 2,271 | `/slack/impact-makers-group` |
| 90 | thehustle | 2,242 | `/slack/thehustleco` |
| 91 | CatalyzeX AI community | 2,104 | `/slack/machinelearningwiki` |
| 92 | Devz | 2,070 | `/slack/devzcommunity` |
| 93 | Unityユーザーグループ | 2,037 | `/slack/unityuserj` |
| 94 | Silicon Prairie Tech | 2,017 | `/slack/siliconprairietech` |
| 95 | Salesforge HQ 🥓 | 1,981 | `/slack/salesforgehq` |
| 96 | #CreativeTribes | 1,969 | `/slack/creativetribes` |
| 97 | Failover Conf | 1,968 | `/slack/failoverconf` |
| 98 | The Community Club | 1,955 | `/slack/commchathq` |
| 99 | Future of SaaS | 1,924 | `/slack/futureofsaas` |
| 100 | Android Developer Group Berlin | 1,901 | `/slack/adg-berlin` |
| 101 | SaaS Linkers Society | 1,841 | `/slack/saaslinkerssociety` |
| 102 | SAAS Link Building | 1,823 | `/slack/linkexchangeabc` |
| 103 | #freelance | 1,811 | `/slack/hashtagfreelance` |
| 104 | Event Modeling | 1,776 | `/slack/eventmodeling` |
| 105 | AWS re:Invent Community | 1,769 | `/slack/awsreinvent2024` |
| 106 | unity | 1,706 | `/slack/unitydevs` |
| 107 | Founded X | 1,680 | `/slack/foundedx` |
| 108 | lyontechhub | 1,580 | `/slack/lyontechhub` |
| 109 | edgejs | 1,569 | `/slack/edgejs` |
| 110 | Code &amp; Supply | 1,565 | `/slack/codeandsupply` |
| 111 | WP Southern Africa | 1,489 | `/slack/wpsa` |
| 112 | MuslimsAndTech | 1,489 | `/slack/muslimsandtech` |
| 113 | Nomads Talk | 1,485 | `/slack/nomadstalk` |
| 114 | SMBPROFITS | 1,461 | `/slack/smbprofits` |
| 115 | NYC Devs | 1,451 | `/slack/nycdevs` |
| 116 | IT Crowd | 1,432 | `/slack/itcrowd` |
| 117 | Site Reliability Engineering(SRE) Slack Community | 1,357 | `/slack/sre-community` |
| 118 | AEM-Tech | 1,333 | `/slack/aem-tech` |
| 119 | Digitales Marketing | 1,325 | `/slack/digitalesmarketing` |
| 120 | Cleveland Tech | 1,325 | `/slack/cleveland-tech` |
| 121 | CTO Craft | 1,324 | `/slack/ctocraft` |
| 122 | Freelance France | 1,308 | `/slack/freelancefrance` |
| 123 | Productivity Hackers | 1,304 | `/slack/productivityhackers` |
| 124 | DevOpsLinks | 1,295 | `/slack/devopslinks` |
| 125 | Digital Seo Society | 1,293 | `/slack/digitalseosociety` |
| 126 | securityboatcommunity | 1,286 | `/slack/securityboatcommunity` |
| 127 | Red Hat Linux Admins | 1,267 | `/slack/redhat-admins` |
| 128 | VR Theory | 1,261 | `/slack/vrtheory` |
| 129 | webperformance | 1,259 | `/slack/webperformance` |
| 130 | The App Developer | 1,251 | `/slack/the-app-developer` |
| 131 | Vancouver Developers | 1,226 | `/slack/yvrdev` |
| 132 | Slovenian Tech Community | 1,202 | `/slack/sloveniantech` |
| 133 | WomeninSales | 1,201 | `/slack/womeninsales` |
| 134 | Outreach Builders | 1,159 | `/slack/outreachbuilders` |
| 135 | CoinMonks | 1,154 | `/slack/coinmonks` |
| 136 | serverless | 1,144 | `/slack/serverlesschat` |
| 137 | web-hh | 1,133 | `/slack/web-hh` |
| 138 | CAST AI Community | 1,129 | `/slack/castai-community` |
| 139 | essteem-members | 1,129 | `/slack/essteem-members` |
| 140 | #podcasters | 1,127 | `/slack/hashtagpodcasters` |
| 141 | Madison | 1,116 | `/slack/madison-community` |
| 142 | Programming Bloggers | 1,111 | `/slack/programmingbloggers` |
| 143 | Embedded Template Library | 1,098 | `/slack/etlcpp` |
| 144 | Commercial Drones | 1,058 | `/slack/commercialdrones` |
| 145 | QtMob | 1,053 | `/slack/qtmob` |
| 146 | Techrity | 1,049 | `/slack/techrityorg` |
| 147 | Node | 1,047 | `/slack/team-nodejs` |
| 148 | CROtricks | 1,001 | `/slack/crotricks` |

### Programming — 82개 (카테고리 총 308개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Elixir | 25,730 | `/slack/elixir-lang` |
| 2 | DataTalks.Club | 19,886 | `/slack/datatalks-club` |
| 3 | Flutter Community | 19,812 | `/slack/fluttercommunity` |
| 4 | DevChat | 19,591 | `/slack/devolio-devchat` |
| 5 | Ruby on Rails Link | 18,017 | `/slack/rubyonrails-link` |
| 6 | Android United | 17,867 | `/slack/android-united` |
| 7 | Elm | 16,561 | `/slack/elmlang` |
| 8 | Data Science Community | 15,973 | `/slack/dscommunity` |
| 9 | Bot Developer Hangout | 15,618 | `/slack/dev4slack` |
| 10 | WeLearnJS | 13,455 | `/slack/learnjs` |
| 11 | clojurians | 12,609 | `/slack/clojurians` |
| 12 | AndroidChat | 11,823 | `/slack/androidchat` |
| 13 | chaosengineering | 10,430 | `/slack/chaosengineering` |
| 14 | SQL Server Community | 10,090 | `/slack/sqlcommunity` |
| 15 | Papers with Code | 8,779 | `/slack/paperswithcode` |
| 16 | Ruby developers | 7,899 | `/slack/rubydevelopers` |
| 17 | Classiq Community | 7,842 | `/slack/classiq-community` |
| 18 | {code} Community | 7,527 | `/slack/codecommunity` |
| 19 | rust | 7,426 | `/slack/rust-lang` |
| 20 | Web Scrapers | 6,921 | `/slack/webscrapers` |
| 21 | uxguide | 5,647 | `/slack/uxguide` |
| 22 | Microsoft Developer Chat | 5,264 | `/slack/msdevchat` |
| 23 | dist-sys | 5,195 | `/slack/dist-sys` |
| 24 | devsChile | 5,070 | `/slack/devschile` |
| 25 | Datawire OSS | 4,889 | `/slack/datawire-oss` |
| 26 | vueslack | 4,782 | `/slack/vueslack` |
| 27 | ddd-cqrs-es | 4,733 | `/slack/ddd-cqrs-es` |
| 28 | Developers Italia | 4,656 | `/slack/developersitalia` |
| 29 | Perfect: Server Side Swift | 4,397 | `/slack/perfectswift` |
| 30 | DSNet - Data Science Network | 4,217 | `/slack/dsnetorg` |
| 31 | TechMasters | 3,917 | `/slack/techmasters` |
| 32 | IoT Geeks | 3,862 | `/slack/edtmeetup` |
| 33 | Google Android Dev Challenge 2017 | 3,767 | `/slack/anddev-challenge` |
| 34 | DesignZoo | 3,749 | `/slack/design-zoo-co` |
| 35 | Cloud Study Network | 3,591 | `/slack/cloudstudynet` |
| 36 | GDG Istanbul | 3,554 | `/slack/gdgistanbul` |
| 37 | Data Discourse | 3,431 | `/slack/experfylabs` |
| 38 | R- Team for Data Analysis | 3,362 | `/slack/r-data-team` |
| 39 | DEVANZ (Developers of AU &amp; NZ + friends) | 3,350 | `/slack/devanz` |
| 40 | swiftindia | 3,100 | `/slack/swiftindia` |
| 41 | machine learning and artificial intelligence | 3,022 | `/slack/ml-ai` |
| 42 | PHP Chat | 2,986 | `/slack/phpchat` |
| 43 | coders-tokyo | 2,859 | `/slack/coders-tokyo` |
| 44 | frontendlondon | 2,601 | `/slack/frontendlondon` |
| 45 | Status | 2,403 | `/slack/status-im` |
| 46 | phpug | 2,283 | `/slack/phpug` |
| 47 | eCommerce Academy | 2,221 | `/slack/ecommercelabs` |
| 48 | mysql-casual | 2,154 | `/slack/mysql-casual` |
| 49 | CatalyzeX AI community | 2,104 | `/slack/machinelearningwiki` |
| 50 | MegaHackathon Panafricain 2023 | 2,083 | `/slack/megahackathon-q0y5578` |
| 51 | Devz | 2,070 | `/slack/devzcommunity` |
| 52 | Node.js | 1,927 | `/slack/node-js` |
| 53 | Android Developer Group Berlin | 1,901 | `/slack/adg-berlin` |
| 54 | BerlinJS | 1,894 | `/slack/berlinjs` |
| 55 | postgresql-jp | 1,838 | `/slack/postgresql-jp` |
| 56 | Web Zurich | 1,814 | `/slack/webzuerich` |
| 57 | Erlang | 1,799 | `/slack/erlanger` |
| 58 | Event Modeling | 1,776 | `/slack/eventmodeling` |
| 59 | Coders Mexico | 1,714 | `/slack/codersmexico` |
| 60 | MariaDB Community Slack | 1,680 | `/slack/mariadb-community` |
| 61 | Italia JS | 1,651 | `/slack/italiajs` |
| 62 | PIGSquad | 1,575 | `/slack/pigsquad` |
| 63 | edgejs | 1,569 | `/slack/edgejs` |
| 64 | Code &amp; Supply | 1,565 | `/slack/codeandsupply` |
| 65 | MuslimsAndTech | 1,489 | `/slack/muslimsandtech` |
| 66 | Nomads Talk | 1,485 | `/slack/nomadstalk` |
| 67 | The MUD Coders Guild | 1,358 | `/slack/mudcoders` |
| 68 | Site Reliability Engineering(SRE) Slack Community | 1,357 | `/slack/sre-community` |
| 69 | AEM-Tech | 1,333 | `/slack/aem-tech` |
| 70 | Cleveland Tech | 1,325 | `/slack/cleveland-tech` |
| 71 | Swift Noobs | 1,322 | `/slack/swiftnoobs` |
| 72 | DevOpsLinks | 1,295 | `/slack/devopslinks` |
| 73 | Red Hat Linux Admins | 1,267 | `/slack/redhat-admins` |
| 74 | The App Developer | 1,251 | `/slack/the-app-developer` |
| 75 | kotlinlang-jp | 1,182 | `/slack/kotlinlang-jp` |
| 76 | serverless | 1,144 | `/slack/serverlesschat` |
| 77 | CAST AI Community | 1,129 | `/slack/castai-community` |
| 78 | Programming Bloggers | 1,111 | `/slack/programmingbloggers` |
| 79 | NUKE | 1,108 | `/slack/nukebuildnet` |
| 80 | Embedded Template Library | 1,098 | `/slack/etlcpp` |
| 81 | QtMob | 1,053 | `/slack/qtmob` |
| 82 | Node | 1,047 | `/slack/team-nodejs` |

### Hardware — 9개 (카테고리 총 23개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | The Maintenance Community by UpKeep | 15,087 | `/slack/maintenancecommunity` |
| 2 | Microsoft Developer Chat | 5,264 | `/slack/msdevchat` |
| 3 | IoT Geeks | 3,862 | `/slack/edtmeetup` |
| 4 | AI Accelerator Institute | 3,610 | `/slack/aiecosystem` |
| 5 | Site Reliability Engineering(SRE) Slack Community | 1,357 | `/slack/sre-community` |
| 6 | VR Theory | 1,261 | `/slack/vrtheory` |
| 7 | Embedded Template Library | 1,098 | `/slack/etlcpp` |
| 8 | MacAdmins | 미측정 | `/slack/macadmins` |
| 9 | Internet of Things | 미측정 | `/slack/anythings` |

### Design — 24개 (카테고리 총 106개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Designer Hangout | 11,026 | `/slack/userexperiencedesign` |
| 2 | French Designers Club | 6,489 | `/slack/frenchdesigners` |
| 3 | Design Talks | 6,127 | `/slack/designtalks` |
| 4 | uxguide | 5,647 | `/slack/uxguide` |
| 5 | ddd-cqrs-es | 4,733 | `/slack/ddd-cqrs-es` |
| 6 | Developers Italia | 4,656 | `/slack/developersitalia` |
| 7 | BetterUX Community | 4,650 | `/slack/betteruxcommunity` |
| 8 | DesignZoo | 3,749 | `/slack/design-zoo-co` |
| 9 | Phase Community | 3,665 | `/slack/phasecommunity` |
| 10 | Get Started in UX Design | 3,614 | `/slack/getstartedinuxdesign` |
| 11 | Mockplus | 3,448 | `/slack/mockplus` |
| 12 | PHP Chat | 2,986 | `/slack/phpchat` |
| 13 | Indian Design Community | 2,797 | `/slack/indiandesigncommunity` |
| 14 | Designer Talk | 2,645 | `/slack/designertalk` |
| 15 | UX Brighton | 2,627 | `/slack/uxbri` |
| 16 | Pro - Learn Design | 2,166 | `/slack/pro-app` |
| 17 | Event Modeling | 1,776 | `/slack/eventmodeling` |
| 18 | Generative art | 1,758 | `/slack/genart` |
| 19 | LibUX | 1,374 | `/slack/libraryux` |
| 20 | Freelance France | 1,308 | `/slack/freelancefrance` |
| 21 | Red Hat Linux Admins | 1,267 | `/slack/redhat-admins` |
| 22 | The App Developer | 1,251 | `/slack/the-app-developer` |
| 23 | Better Web Type | 1,073 | `/slack/betterwebtype` |
| 24 | Techrity | 1,049 | `/slack/techrityorg` |

### Business — 61개 (카테고리 총 272개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Product School | 30,935 | `/slack/product-school` |
| 2 | MindtheProduct | 28,182 | `/slack/mindtheproduct` |
| 3 | Lewis C. Lin&#39;s Interview Community | 19,294 | `/slack/pminterview` |
| 4 | Product Marketing Alliance | 19,259 | `/slack/product-marketing-all` |
| 5 | growmance | 18,855 | `/slack/growmance` |
| 6 | peoplegeeks | 16,758 | `/slack/peoplegeeks` |
| 7 | Product-Led Alliance | 15,902 | `/slack/productled` |
| 8 | #people | 14,136 | `/slack/hashtagpeople` |
| 9 | Product HQ | 12,492 | `/slack/productmanagerhq` |
| 10 | CRO Growth Hacks | 10,910 | `/slack/crohacks` |
| 11 | Resources for Humans | 8,232 | `/slack/resourcesforhumans` |
| 12 | PLG | 8,098 | `/slack/productledgrowth` |
| 13 | Startup Chat | 7,894 | `/slack/startupfoundation` |
| 14 | French Designers Club | 6,489 | `/slack/frenchdesigners` |
| 15 | #OhanaSlack ☁️ | 6,433 | `/slack/salesforceohana` |
| 16 | Pro SEO &amp; Link Builders (Backlinks Exchange) | 5,978 | `/slack/seo-backlink` |
| 17 | No Code Founders | 5,844 | `/slack/nocodefounders` |
| 18 | Product Buds | 5,443 | `/slack/productbuds` |
| 19 | techlondon | 5,152 | `/slack/techlondon` |
| 20 | Founderopedia | 4,850 | `/slack/founderopedia` |
| 21 | ddd-cqrs-es | 4,733 | `/slack/ddd-cqrs-es` |
| 22 | Seoul Startups | 4,236 | `/slack/seoulstartups` |
| 23 | freelancelead | 4,122 | `/slack/freelancelead` |
| 24 | Org Designers | 4,044 | `/slack/orgdesigners` |
| 25 | TechMasters | 3,917 | `/slack/techmasters` |
| 26 | BLKNS Community | 3,702 | `/slack/blkns-community` |
| 27 | Get Started in UX Design | 3,614 | `/slack/getstartedinuxdesign` |
| 28 | Leaders Who Launch 🚀 | 3,248 | `/slack/leaderswholaunch` |
| 29 | fintechfolk | 3,070 | `/slack/fintechfolk` |
| 30 | Marketers Chat | 3,015 | `/slack/marketer` |
| 31 | Finances | 2,983 | `/slack/hexwick` |
| 32 | HRAIZON | 2,975 | `/slack/hraizon` |
| 33 | Shutting Down 12/7 - Join the New Career Commons | 2,938 | `/slack/fka-cc` |
| 34 | Profit Society | 2,639 | `/slack/profitsociety` |
| 35 | UX Brighton | 2,627 | `/slack/uxbri` |
| 36 | PathFinderz Community | 2,318 | `/slack/pathfinderzcommunity` |
| 37 | Hashtag Investing | 2,269 | `/slack/hashtaginvesting` |
| 38 | thehustle | 2,242 | `/slack/thehustleco` |
| 39 | Remote SEO Jobs &amp; Breaking SEO News | 2,020 | `/slack/remoteseojobs` |
| 40 | #CreativeTribes | 1,969 | `/slack/creativetribes` |
| 41 | Future of SaaS | 1,924 | `/slack/futureofsaas` |
| 42 | International Business Community | 1,847 | `/slack/intl-business` |
| 43 | #freelance | 1,811 | `/slack/hashtagfreelance` |
| 44 | AWS re:Invent Community | 1,769 | `/slack/awsreinvent2024` |
| 45 | Founded X | 1,680 | `/slack/foundedx` |
| 46 | Fractionals United | 1,653 | `/slack/fractionalsunited` |
| 47 | Clever Ads | 1,571 | `/slack/cleveradssuite` |
| 48 | SMBPROFITS | 1,461 | `/slack/smbprofits` |
| 49 | IdeaTrek | 1,457 | `/slack/ideatrek` |
| 50 | CTO Craft | 1,324 | `/slack/ctocraft` |
| 51 | TheLatinista | 1,288 | `/slack/thelatinista` |
| 52 | Marketing Agencies Circle | 1,248 | `/slack/agneciescircle` |
| 53 | Grow Your Agency | 1,235 | `/slack/growyouragency` |
| 54 | WomeninSales | 1,201 | `/slack/womeninsales` |
| 55 | Rankflowmedia | 1,194 | `/slack/rankflowmedia` |
| 56 | Outreach Builders | 1,159 | `/slack/outreachbuilders` |
| 57 | Outreach Desk | 1,158 | `/slack/outreachdesk` |
| 58 | MarketingCzSk | 1,071 | `/slack/marketingczsk` |
| 59 | Commercial Drones | 1,058 | `/slack/commercialdrones` |
| 60 | Real Estate Growth Hackers | 1,015 | `/slack/regrowthhackers` |
| 61 | CROtricks | 1,001 | `/slack/crotricks` |

### Startup — 38개 (카테고리 총 214개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Product School | 30,935 | `/slack/product-school` |
| 2 | Lewis C. Lin&#39;s Interview Community | 19,294 | `/slack/pminterview` |
| 3 | growmance | 18,855 | `/slack/growmance` |
| 4 | Resources for Humans | 8,232 | `/slack/resourcesforhumans` |
| 5 | Startup Chat | 7,894 | `/slack/startupfoundation` |
| 6 | Web Scrapers | 6,921 | `/slack/webscrapers` |
| 7 | French Designers Club | 6,489 | `/slack/frenchdesigners` |
| 8 | Triangle Designers | 6,293 | `/slack/tridesign` |
| 9 | Conversa Career | 6,090 | `/slack/conversa-career` |
| 10 | Remotely One | 6,043 | `/slack/remotelyone` |
| 11 | No Code Founders | 5,844 | `/slack/nocodefounders` |
| 12 | UiPath Community | 5,745 | `/slack/uipathcommunity` |
| 13 | Founderopedia | 4,850 | `/slack/founderopedia` |
| 14 | Perfect: Server Side Swift | 4,397 | `/slack/perfectswift` |
| 15 | Seoul Startups | 4,236 | `/slack/seoulstartups` |
| 16 | Org Designers | 4,044 | `/slack/orgdesigners` |
| 17 | BLKNS Community | 3,702 | `/slack/blkns-community` |
| 18 | Leaders Who Launch 🚀 | 3,248 | `/slack/leaderswholaunch` |
| 19 | Sales Enablement Collective | 3,109 | `/slack/sales-enablement-all` |
| 20 | HRAIZON | 2,975 | `/slack/hraizon` |
| 21 | Purpose Community | 2,410 | `/slack/purpose-community` |
| 22 | eCommerce Academy | 2,221 | `/slack/ecommercelabs` |
| 23 | Pro - Learn Design | 2,166 | `/slack/pro-app` |
| 24 | Salesforge HQ 🥓 | 1,981 | `/slack/salesforgehq` |
| 25 | The Community Club | 1,955 | `/slack/commchathq` |
| 26 | Future of SaaS | 1,924 | `/slack/futureofsaas` |
| 27 | International Business Community | 1,847 | `/slack/intl-business` |
| 28 | Founded X | 1,680 | `/slack/foundedx` |
| 29 | edgejs | 1,569 | `/slack/edgejs` |
| 30 | SMBPROFITS | 1,461 | `/slack/smbprofits` |
| 31 | IdeaTrek | 1,457 | `/slack/ideatrek` |
| 32 | DevOpsLinks | 1,295 | `/slack/devopslinks` |
| 33 | Grow Your Agency | 1,235 | `/slack/growyouragency` |
| 34 | Sales On Autopilot Community | 1,183 | `/slack/salesonautopi-mrg3298` |
| 35 | ATX Chat | 1,177 | `/slack/atx-chatgroup` |
| 36 | Outreach Desk | 1,158 | `/slack/outreachdesk` |
| 37 | MarketingCzSk | 1,071 | `/slack/marketingczsk` |
| 38 | Techrity | 1,049 | `/slack/techrityorg` |

### Marketing — 33개 (카테고리 총 134개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Online Geniuses | 21,995 | `/slack/onlinegeniuses` |
| 2 | Product Marketing Alliance | 19,259 | `/slack/product-marketing-all` |
| 3 | growmance | 18,855 | `/slack/growmance` |
| 4 | Product-Led Alliance | 15,902 | `/slack/productled` |
| 5 | CRO Growth Hacks | 10,910 | `/slack/crohacks` |
| 6 | PLG | 8,098 | `/slack/productledgrowth` |
| 7 | Pro SEO &amp; Link Builders (Backlinks Exchange) | 5,978 | `/slack/seo-backlink` |
| 8 | Leaders Who Launch 🚀 | 3,248 | `/slack/leaderswholaunch` |
| 9 | Sales Enablement Collective | 3,109 | `/slack/sales-enablement-all` |
| 10 | Marketers Chat | 3,015 | `/slack/marketer` |
| 11 | Tech Reach Pro | 2,702 | `/slack/tech-reach-pro` |
| 12 | Profit Society | 2,639 | `/slack/profitsociety` |
| 13 | PathFinderz Community | 2,318 | `/slack/pathfinderzcommunity` |
| 14 | Remote SEO Jobs &amp; Breaking SEO News | 2,020 | `/slack/remoteseojobs` |
| 15 | Salesforge HQ 🥓 | 1,981 | `/slack/salesforgehq` |
| 16 | #CreativeTribes | 1,969 | `/slack/creativetribes` |
| 17 | SaaS Linkers Society | 1,841 | `/slack/saaslinkerssociety` |
| 18 | SAAS Link Building | 1,823 | `/slack/linkexchangeabc` |
| 19 | Filter Growth | 1,602 | `/slack/filtergrowth` |
| 20 | Clever Ads | 1,571 | `/slack/cleveradssuite` |
| 21 | Pro Links Hub | 1,510 | `/slack/prolinkshub` |
| 22 | AEM-Tech | 1,333 | `/slack/aem-tech` |
| 23 | Digitales Marketing | 1,325 | `/slack/digitalesmarketing` |
| 24 | Digital Seo Society | 1,293 | `/slack/digitalseosociety` |
| 25 | Marketing Agencies Circle | 1,248 | `/slack/agneciescircle` |
| 26 | Grow Your Agency | 1,235 | `/slack/growyouragency` |
| 27 | Rankflowmedia | 1,194 | `/slack/rankflowmedia` |
| 28 | Sales On Autopilot Community | 1,183 | `/slack/salesonautopi-mrg3298` |
| 29 | Outreach Builders | 1,159 | `/slack/outreachbuilders` |
| 30 | Outreach Desk | 1,158 | `/slack/outreachdesk` |
| 31 | MarketingCzSk | 1,071 | `/slack/marketingczsk` |
| 32 | Real Estate Growth Hackers | 1,015 | `/slack/regrowthhackers` |
| 33 | CROtricks | 1,001 | `/slack/crotricks` |

### eCommerce — 9개 (카테고리 총 43개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Profit Society | 2,639 | `/slack/profitsociety` |
| 2 | eCommerce Academy | 2,221 | `/slack/ecommercelabs` |
| 3 | International Business Community | 1,847 | `/slack/intl-business` |
| 4 | SAAS Link Building | 1,823 | `/slack/linkexchangeabc` |
| 5 | Filter Growth | 1,602 | `/slack/filtergrowth` |
| 6 | Clever Ads | 1,571 | `/slack/cleveradssuite` |
| 7 | Marketing Agencies Circle | 1,248 | `/slack/agneciescircle` |
| 8 | Startup Berlin | 미측정 | `/slack/startupberlin` |
| 9 | #hostingtalk | 미측정 | `/slack/servermeister` |

### Finance — 9개 (카테고리 총 49개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | BitcoinMarkets | 8,551 | `/slack/reddit-bitcoinmarkets` |
| 2 | fintechfolk | 3,070 | `/slack/fintechfolk` |
| 3 | Finances | 2,983 | `/slack/hexwick` |
| 4 | wavesplatform | 2,454 | `/slack/wavesplatform` |
| 5 | Hashtag Investing | 2,269 | `/slack/hashtaginvesting` |
| 6 | Cryptominded | 2,136 | `/slack/cryptominded` |
| 7 | CoinMonks | 1,154 | `/slack/coinmonks` |
| 8 | Closingbell | 미측정 | `/slack/closingbell` |
| 9 | VC Club | 미측정 | `/slack/venturecapital` |

### Crypto — 7개 (카테고리 총 48개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | BitcoinMarkets | 8,551 | `/slack/reddit-bitcoinmarkets` |
| 2 | Blockstack | 3,268 | `/slack/blockstack` |
| 3 | wavesplatform | 2,454 | `/slack/wavesplatform` |
| 4 | Cryptominded | 2,136 | `/slack/cryptominded` |
| 5 | CoinMonks | 1,154 | `/slack/coinmonks` |
| 6 | SAFE Network | 미측정 | `/slack/safenetwork` |
| 7 | Infosec Community | 미측정 | `/slack/infosecnetwork` |

### Music — 8개 (카테고리 총 28개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | #Music | 2,090 | `/slack/hashtagmusic` |
| 2 | Generative art | 1,758 | `/slack/genart` |
| 3 | AudioGearz | 1,723 | `/slack/audiogearz` |
| 4 | Radiant Community | 1,541 | `/slack/radiantdj` |
| 5 | The Spoken Word | 1,266 | `/slack/thespokenword` |
| 6 | festivals | 1,011 | `/slack/thefestivals` |
| 7 | Musicbiz | 미측정 | `/slack/musicbizteam` |
| 8 | Rdio Lovers | 미측정 | `/slack/rdiolovers` |

### Gaming — 7개 (카테고리 총 46개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | #DNDRPG | 7,164 | `/slack/dndrpg` |
| 2 | #gaming | 2,983 | `/slack/hashtaggaming` |
| 3 | Love For Games | 1,735 | `/slack/loveforgames` |
| 4 | PIGSquad | 1,575 | `/slack/pigsquad` |
| 5 | RPG Talk | 1,379 | `/slack/roleplayinggames` |
| 6 | The MUD Coders Guild | 1,358 | `/slack/mudcoders` |
| 7 | Paleotronic Retro-Chat | 미측정 | `/slack/paleotronic` |

### Sports — 2개 (카테고리 총 18개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | MegaHackathon Panafricain 2023 | 2,083 | `/slack/megahackathon-q0y5578` |
| 2 | Street Workout | 1,332 | `/slack/street-workout` |

### Entertainment — 8개 (카테고리 총 51개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | MegaHackathon Panafricain 2023 | 2,083 | `/slack/megahackathon-q0y5578` |
| 2 | Generative art | 1,758 | `/slack/genart` |
| 3 | Radiant Community | 1,541 | `/slack/radiantdj` |
| 4 | IT Crowd | 1,432 | `/slack/itcrowd` |
| 5 | RPG Talk | 1,379 | `/slack/roleplayinggames` |
| 6 | The Spoken Word | 1,266 | `/slack/thespokenword` |
| 7 | #podcasters | 1,127 | `/slack/hashtagpodcasters` |
| 8 | festivals | 1,011 | `/slack/thefestivals` |

### Travel — 3개 (카테고리 총 29개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Warde | 6,908 | `/slack/ourwarde` |
| 2 | Nomads Talk | 1,485 | `/slack/nomadstalk` |
| 3 | #nomads | 미측정 | `/slack/hashtagnomads` |

### Work — 27개 (카테고리 총 117개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | MindtheProduct | 28,182 | `/slack/mindtheproduct` |
| 2 | DevChat | 19,591 | `/slack/devolio-devchat` |
| 3 | peoplegeeks | 16,758 | `/slack/peoplegeeks` |
| 4 | The Maintenance Community by UpKeep | 15,087 | `/slack/maintenancecommunity` |
| 5 | #people | 14,136 | `/slack/hashtagpeople` |
| 6 | Papers with Code | 8,779 | `/slack/paperswithcode` |
| 7 | Women in Tech. | 6,968 | `/slack/womxnintechto` |
| 8 | Conversa Career | 6,090 | `/slack/conversa-career` |
| 9 | Remotely One | 6,043 | `/slack/remotelyone` |
| 10 | freelancelead | 4,122 | `/slack/freelancelead` |
| 11 | Org Designers | 4,044 | `/slack/orgdesigners` |
| 12 | AfriSplash Remotely | 3,356 | `/slack/afrisplash` |
| 13 | machine learning and artificial intelligence | 3,022 | `/slack/ml-ai` |
| 14 | Shutting Down 12/7 - Join the New Career Commons | 2,938 | `/slack/fka-cc` |
| 15 | Indian Design Community | 2,797 | `/slack/indiandesigncommunity` |
| 16 | Purpose Community | 2,410 | `/slack/purpose-community` |
| 17 | SUPER WORKERS | 2,281 | `/slack/superworkers` |
| 18 | CoronaHub | 2,035 | `/slack/coronahub` |
| 19 | SaaS Linkers Society | 1,841 | `/slack/saaslinkerssociety` |
| 20 | #freelance | 1,811 | `/slack/hashtagfreelance` |
| 21 | Fractionals United | 1,653 | `/slack/fractionalsunited` |
| 22 | Overseas Vietnamese | 1,522 | `/slack/overseasvietnamese` |
| 23 | LibUX | 1,374 | `/slack/libraryux` |
| 24 | Productivity Hackers | 1,304 | `/slack/productivityhackers` |
| 25 | essteem-members | 1,129 | `/slack/essteem-members` |
| 26 | Madison | 1,116 | `/slack/madison-community` |
| 27 | Commercial Drones | 1,058 | `/slack/commercialdrones` |

### Learning — 25개 (카테고리 총 119개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | DataTalks.Club | 19,886 | `/slack/datatalks-club` |
| 2 | DevChat | 19,591 | `/slack/devolio-devchat` |
| 3 | WeLearnJS | 13,455 | `/slack/learnjs` |
| 4 | {code} Community | 7,527 | `/slack/codecommunity` |
| 5 | Do The Math 2 | 5,100 | `/slack/dothemath2` |
| 6 | Learn Slack | 4,467 | `/slack/learn-slack` |
| 7 | DSNet - Data Science Network | 4,217 | `/slack/dsnetorg` |
| 8 | ケムステSlack | 3,803 | `/slack/chem-station` |
| 9 | BLKNS Community | 3,702 | `/slack/blkns-community` |
| 10 | AI Accelerator Institute | 3,610 | `/slack/aiecosystem` |
| 11 | R- Team for Data Analysis | 3,362 | `/slack/r-data-team` |
| 12 | machine learning group | 3,198 | `/slack/machine-group` |
| 13 | swiftindia | 3,100 | `/slack/swiftindia` |
| 14 | KnitChats Member Community | 2,591 | `/slack/knitchatsgroup` |
| 15 | Hashtag Investing | 2,269 | `/slack/hashtaginvesting` |
| 16 | The Community Club | 1,955 | `/slack/commchathq` |
| 17 | MariaDB Community Slack | 1,680 | `/slack/mariadb-community` |
| 18 | Fractionals United | 1,653 | `/slack/fractionalsunited` |
| 19 | IdeaTrek | 1,457 | `/slack/ideatrek` |
| 20 | LibUX | 1,374 | `/slack/libraryux` |
| 21 | CTO Craft | 1,324 | `/slack/ctocraft` |
| 22 | Learn English | 1,207 | `/slack/learn-english-network` |
| 23 | Better Web Type | 1,073 | `/slack/betterwebtype` |
| 24 | QtMob | 1,053 | `/slack/qtmob` |
| 25 | Node | 1,047 | `/slack/team-nodejs` |

### Science — 15개 (카테고리 총 38개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | DataTalks.Club | 19,886 | `/slack/datatalks-club` |
| 2 | Data Science Community | 15,973 | `/slack/dscommunity` |
| 3 | Generative AI Central | 12,601 | `/slack/gen-ai-central` |
| 4 | Classiq Community | 7,842 | `/slack/classiq-community` |
| 5 | ケムステSlack | 3,803 | `/slack/chem-station` |
| 6 | Data Discourse | 3,431 | `/slack/experfylabs` |
| 7 | machine learning group | 3,198 | `/slack/machine-group` |
| 8 | Impact Makers | 2,271 | `/slack/impact-makers-group` |
| 9 | CatalyzeX AI community | 2,104 | `/slack/machinelearningwiki` |
| 10 | CoronaHub | 2,035 | `/slack/coronahub` |
| 11 | Ethnography Hangout | 미측정 | `/slack/ethnographyhangout` |
| 12 | Data Scientists | 미측정 | `/slack/datascientists` |
| 13 | The Spatial Community | 미측정 | `/slack/gisdevs` |
| 14 | spark-ml | 미측정 | `/slack/spark-ml` |
| 15 | Morocco | 미측정 | `/slack/comm-morocco` |

### Life — 13개 (카테고리 총 75개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | 18percent | 17,614 | `/slack/18percent` |
| 2 | Remotely One | 6,043 | `/slack/remotelyone` |
| 3 | We Fast - Intermittent Fasting (IF) Club | 5,602 | `/slack/wefast` |
| 4 | Hikers &amp; Backpackers | 3,119 | `/slack/hikers-backpackers` |
| 5 | introverts | 2,421 | `/slack/introverts` |
| 6 | SUPER WORKERS | 2,281 | `/slack/superworkers` |
| 7 | Impact Makers | 2,271 | `/slack/impact-makers-group` |
| 8 | Overseas Vietnamese | 1,522 | `/slack/overseasvietnamese` |
| 9 | Street Workout | 1,332 | `/slack/street-workout` |
| 10 | Productivity Hackers | 1,304 | `/slack/productivityhackers` |
| 11 | Learn English | 1,207 | `/slack/learn-english-network` |
| 12 | Madison | 1,116 | `/slack/madison-community` |
| 13 | talk.coffee | 1,070 | `/slack/talkcoffee` |

### Health — 5개 (카테고리 총 25개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | 18percent | 17,614 | `/slack/18percent` |
| 2 | We Fast - Intermittent Fasting (IF) Club | 5,602 | `/slack/wefast` |
| 3 | Hikers &amp; Backpackers | 3,119 | `/slack/hikers-backpackers` |
| 4 | CoronaHub | 2,035 | `/slack/coronahub` |
| 5 | Street Workout | 1,332 | `/slack/street-workout` |

### Food — 2개 (카테고리 총 13개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | We Fast - Intermittent Fasting (IF) Club | 5,602 | `/slack/wefast` |
| 2 | talk.coffee | 1,070 | `/slack/talkcoffee` |

### Hobby — 10개 (카테고리 총 52개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | #DNDRPG | 7,164 | `/slack/dndrpg` |
| 2 | Hikers &amp; Backpackers | 3,119 | `/slack/hikers-backpackers` |
| 3 | KnitChats Member Community | 2,591 | `/slack/knitchatsgroup` |
| 4 | AudioGearz | 1,723 | `/slack/audiogearz` |
| 5 | RPG Talk | 1,379 | `/slack/roleplayinggames` |
| 6 | The MUD Coders Guild | 1,358 | `/slack/mudcoders` |
| 7 | The Spoken Word | 1,266 | `/slack/thespokenword` |
| 8 | Learn English | 1,207 | `/slack/learn-english-network` |
| 9 | Programming Bloggers | 1,111 | `/slack/programmingbloggers` |
| 10 | talk.coffee | 1,070 | `/slack/talkcoffee` |

### Social — 12개 (카테고리 총 130개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Online Geniuses | 21,995 | `/slack/onlinegeniuses` |
| 2 | Techqueria - Latiné In Tech | 18,526 | `/slack/techqueria` |
| 3 | devsChile | 5,070 | `/slack/devschile` |
| 4 | introverts | 2,421 | `/slack/introverts` |
| 5 | SUPER WORKERS | 2,281 | `/slack/superworkers` |
| 6 | thehustle | 2,242 | `/slack/thehustleco` |
| 7 | AudioGearz | 1,723 | `/slack/audiogearz` |
| 8 | Filter Growth | 1,602 | `/slack/filtergrowth` |
| 9 | Freelance France | 1,308 | `/slack/freelancefrance` |
| 10 | TheLatinista | 1,288 | `/slack/thelatinista` |
| 11 | Sales On Autopilot Community | 1,183 | `/slack/salesonautopi-mrg3298` |
| 12 | ATX Chat | 1,177 | `/slack/atx-chatgroup` |

### User Community — 55개 (카테고리 총 250개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Flutter Community | 19,812 | `/slack/fluttercommunity` |
| 2 | Product Marketing Alliance | 19,259 | `/slack/product-marketing-all` |
| 3 | Techqueria - Latiné In Tech | 18,526 | `/slack/techqueria` |
| 4 | Ruby on Rails Link | 18,017 | `/slack/rubyonrails-link` |
| 5 | Android United | 17,867 | `/slack/android-united` |
| 6 | Bot Developer Hangout | 15,618 | `/slack/dev4slack` |
| 7 | #people | 14,136 | `/slack/hashtagpeople` |
| 8 | clojurians | 12,609 | `/slack/clojurians` |
| 9 | AndroidChat | 11,823 | `/slack/androidchat` |
| 10 | SQL Server Community | 10,090 | `/slack/sqlcommunity` |
| 11 | {code} Community | 7,527 | `/slack/codecommunity` |
| 12 | rust | 7,426 | `/slack/rust-lang` |
| 13 | #DNDRPG | 7,164 | `/slack/dndrpg` |
| 14 | Warde | 6,908 | `/slack/ourwarde` |
| 15 | South Florida Tech Community | 6,448 | `/slack/southfloridatech` |
| 16 | #OhanaSlack ☁️ | 6,433 | `/slack/salesforceohana` |
| 17 | UiPath Community | 5,745 | `/slack/uipathcommunity` |
| 18 | Product Buds | 5,443 | `/slack/productbuds` |
| 19 | Datawire OSS | 4,889 | `/slack/datawire-oss` |
| 20 | vueslack | 4,782 | `/slack/vueslack` |
| 21 | Developers Italia | 4,656 | `/slack/developersitalia` |
| 22 | BetterUX Community | 4,650 | `/slack/betteruxcommunity` |
| 23 | Vulcan | 4,378 | `/slack/vulcanjs` |
| 24 | Communautés Montpellier | 4,237 | `/slack/comm-montpellier` |
| 25 | freelancelead | 4,122 | `/slack/freelancelead` |
| 26 | Akeneo PIM User Group | 3,880 | `/slack/akeneopim-ug` |
| 27 | Phase Community | 3,665 | `/slack/phasecommunity` |
| 28 | Get Started in UX Design | 3,614 | `/slack/getstartedinuxdesign` |
| 29 | Cloud Study Network | 3,591 | `/slack/cloudstudynet` |
| 30 | AfriSplash Remotely | 3,356 | `/slack/afrisplash` |
| 31 | coders-tokyo | 2,859 | `/slack/coders-tokyo` |
| 32 | Indian Design Community | 2,797 | `/slack/indiandesigncommunity` |
| 33 | UX Brighton | 2,627 | `/slack/uxbri` |
| 34 | KnitChats Member Community | 2,591 | `/slack/knitchatsgroup` |
| 35 | introverts | 2,421 | `/slack/introverts` |
| 36 | Status | 2,403 | `/slack/status-im` |
| 37 | PathFinderz Community | 2,318 | `/slack/pathfinderzcommunity` |
| 38 | Pro - Learn Design | 2,166 | `/slack/pro-app` |
| 39 | Cryptominded | 2,136 | `/slack/cryptominded` |
| 40 | Devz | 2,070 | `/slack/devzcommunity` |
| 41 | AWS re:Invent Community | 1,769 | `/slack/awsreinvent2024` |
| 42 | unity | 1,706 | `/slack/unitydevs` |
| 43 | MariaDB Community Slack | 1,680 | `/slack/mariadb-community` |
| 44 | Code &amp; Supply | 1,565 | `/slack/codeandsupply` |
| 45 | Radiant Community | 1,541 | `/slack/radiantdj` |
| 46 | Overseas Vietnamese | 1,522 | `/slack/overseasvietnamese` |
| 47 | MuslimsAndTech | 1,489 | `/slack/muslimsandtech` |
| 48 | WP Southern Africa | 1,489 | `/slack/wpsa` |
| 49 | IT Crowd | 1,432 | `/slack/itcrowd` |
| 50 | Digital Seo Society | 1,293 | `/slack/digitalseosociety` |
| 51 | securityboatcommunity | 1,286 | `/slack/securityboatcommunity` |
| 52 | VR Theory | 1,261 | `/slack/vrtheory` |
| 53 | ATX Chat | 1,177 | `/slack/atx-chatgroup` |
| 54 | CAST AI Community | 1,129 | `/slack/castai-community` |
| 55 | #podcasters | 1,127 | `/slack/hashtagpodcasters` |

### Event — 5개 (카테고리 총 20개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Remote SEO Jobs &amp; Breaking SEO News | 2,020 | `/slack/remoteseojobs` |
| 2 | Failover Conf | 1,968 | `/slack/failoverconf` |
| 3 | festivals | 1,011 | `/slack/thefestivals` |
| 4 | Morocco | 미측정 | `/slack/comm-morocco` |
| 5 | PHglobal | 미측정 | `/slack/phglobal` |

### Regional — 27개 (카테고리 총 109개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | NYCTech | 19,288 | `/slack/nyctech` |
| 2 | ZATech | 18,726 | `/slack/zatech` |
| 3 | DCTech | 17,111 | `/slack/dctech` |
| 4 | South Florida Tech Community | 6,448 | `/slack/southfloridatech` |
| 5 | Triangle Designers | 6,293 | `/slack/tridesign` |
| 6 | techlondon | 5,152 | `/slack/techlondon` |
| 7 | Chicago Tech | 4,754 | `/slack/chicago-tech` |
| 8 | Communautés Montpellier | 4,237 | `/slack/comm-montpellier` |
| 9 | GDG Istanbul | 3,554 | `/slack/gdgistanbul` |
| 10 | Berlin Techs | 3,381 | `/slack/berlintechs` |
| 11 | DEVANZ (Developers of AU &amp; NZ + friends) | 3,350 | `/slack/devanz` |
| 12 | frontendlondon | 2,601 | `/slack/frontendlondon` |
| 13 | mysql-casual | 2,154 | `/slack/mysql-casual` |
| 14 | Unityユーザーグループ | 2,037 | `/slack/unityuserj` |
| 15 | Silicon Prairie Tech | 2,017 | `/slack/siliconprairietech` |
| 16 | BerlinJS | 1,894 | `/slack/berlinjs` |
| 17 | postgresql-jp | 1,838 | `/slack/postgresql-jp` |
| 18 | Web Zurich | 1,814 | `/slack/webzuerich` |
| 19 | Coders Mexico | 1,714 | `/slack/codersmexico` |
| 20 | Italia JS | 1,651 | `/slack/italiajs` |
| 21 | lyontechhub | 1,580 | `/slack/lyontechhub` |
| 22 | WP Southern Africa | 1,489 | `/slack/wpsa` |
| 23 | NYC Devs | 1,451 | `/slack/nycdevs` |
| 24 | Cleveland Tech | 1,325 | `/slack/cleveland-tech` |
| 25 | Vancouver Developers | 1,226 | `/slack/yvrdev` |
| 26 | Slovenian Tech Community | 1,202 | `/slack/sloveniantech` |
| 27 | web-hh | 1,133 | `/slack/web-hh` |

### Female — 9개 (카테고리 총 18개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Women in Tech. | 6,968 | `/slack/womxnintechto` |
| 2 | Warde | 6,908 | `/slack/ourwarde` |
| 3 | TheLatinista | 1,288 | `/slack/thelatinista` |
| 4 | WomeninSales | 1,201 | `/slack/womeninsales` |
| 5 | essteem-members | 1,129 | `/slack/essteem-members` |
| 6 | LGBTQ in Technology | 미측정 | `/slack/lgbt` |
| 7 | Women In Technology | 미측정 | `/slack/womenintech` |
| 8 | Together Digital | 미측정 | `/slack/togetherdigital` |
| 9 | #FemaleFounders | 미측정 | `/slack/femalefounders` |

### Male — 1개 (카테고리 총 4개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | LGBTQ in Technology | 미측정 | `/slack/lgbt` |

### Other — 7개 (카테고리 총 38개)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | securityboatcommunity | 1,286 | `/slack/securityboatcommunity` |
| 2 | Rankflowmedia | 1,194 | `/slack/rankflowmedia` |
| 3 | Better Web Type | 1,073 | `/slack/betterwebtype` |
| 4 | learnMandarin | 미측정 | `/slack/learnmandarin` |
| 5 | MJ Freeway Cannabis Consulting | 미측정 | `/slack/mjfreeway` |
| 6 | Quantify Support | 미측정 | `/slack/qntify` |
| 7 | Kingdom Builders | 미측정 | `/slack/kbmm` |

## 고유 그룹 상위 60 (중복 제거, 멤버수 내림차순)

| # | 그룹명 | 멤버수 | slofile 경로 |
|---|---|---|---|
| 1 | Product School | 30,935 | `/slack/product-school` |
| 2 | MindtheProduct | 28,182 | `/slack/mindtheproduct` |
| 3 | Elixir | 25,730 | `/slack/elixir-lang` |
| 4 | Online Geniuses | 21,995 | `/slack/onlinegeniuses` |
| 5 | DataTalks.Club | 19,886 | `/slack/datatalks-club` |
| 6 | Flutter Community | 19,812 | `/slack/fluttercommunity` |
| 7 | Postgres | 19,797 | `/slack/postgresteam` |
| 8 | DevChat | 19,591 | `/slack/devolio-devchat` |
| 9 | Lewis C. Lin&#39;s Interview Community | 19,294 | `/slack/pminterview` |
| 10 | NYCTech | 19,288 | `/slack/nyctech` |
| 11 | Product Marketing Alliance | 19,259 | `/slack/product-marketing-all` |
| 12 | growmance | 18,855 | `/slack/growmance` |
| 13 | ZATech | 18,726 | `/slack/zatech` |
| 14 | Techqueria - Latiné In Tech | 18,526 | `/slack/techqueria` |
| 15 | Ruby on Rails Link | 18,017 | `/slack/rubyonrails-link` |
| 16 | Android United | 17,867 | `/slack/android-united` |
| 17 | 18percent | 17,614 | `/slack/18percent` |
| 18 | DCTech | 17,111 | `/slack/dctech` |
| 19 | peoplegeeks | 16,758 | `/slack/peoplegeeks` |
| 20 | Elm | 16,561 | `/slack/elmlang` |
| 21 | Data Science Community | 15,973 | `/slack/dscommunity` |
| 22 | Product-Led Alliance | 15,902 | `/slack/productled` |
| 23 | Bot Developer Hangout | 15,618 | `/slack/dev4slack` |
| 24 | The Maintenance Community by UpKeep | 15,087 | `/slack/maintenancecommunity` |
| 25 | #people | 14,136 | `/slack/hashtagpeople` |
| 26 | WeLearnJS | 13,455 | `/slack/learnjs` |
| 27 | clojurians | 12,609 | `/slack/clojurians` |
| 28 | Generative AI Central | 12,601 | `/slack/gen-ai-central` |
| 29 | Product HQ | 12,492 | `/slack/productmanagerhq` |
| 30 | AndroidChat | 11,823 | `/slack/androidchat` |
| 31 | Designer Hangout | 11,026 | `/slack/userexperiencedesign` |
| 32 | CRO Growth Hacks | 10,910 | `/slack/crohacks` |
| 33 | chaosengineering | 10,430 | `/slack/chaosengineering` |
| 34 | SQL Server Community | 10,090 | `/slack/sqlcommunity` |
| 35 | Papers with Code | 8,779 | `/slack/paperswithcode` |
| 36 | BitcoinMarkets | 8,551 | `/slack/reddit-bitcoinmarkets` |
| 37 | Resources for Humans | 8,232 | `/slack/resourcesforhumans` |
| 38 | PLG | 8,098 | `/slack/productledgrowth` |
| 39 | Ruby developers | 7,899 | `/slack/rubydevelopers` |
| 40 | Startup Chat | 7,894 | `/slack/startupfoundation` |
| 41 | Classiq Community | 7,842 | `/slack/classiq-community` |
| 42 | {code} Community | 7,527 | `/slack/codecommunity` |
| 43 | rust | 7,426 | `/slack/rust-lang` |
| 44 | #DNDRPG | 7,164 | `/slack/dndrpg` |
| 45 | Women in Tech. | 6,968 | `/slack/womxnintechto` |
| 46 | Web Scrapers | 6,921 | `/slack/webscrapers` |
| 47 | Warde | 6,908 | `/slack/ourwarde` |
| 48 | French Designers Club | 6,489 | `/slack/frenchdesigners` |
| 49 | South Florida Tech Community | 6,448 | `/slack/southfloridatech` |
| 50 | #OhanaSlack ☁️ | 6,433 | `/slack/salesforceohana` |
| 51 | Triangle Designers | 6,293 | `/slack/tridesign` |
| 52 | Design Talks | 6,127 | `/slack/designtalks` |
| 53 | Conversa Career | 6,090 | `/slack/conversa-career` |
| 54 | Remotely One | 6,043 | `/slack/remotelyone` |
| 55 | Pro SEO &amp; Link Builders (Backlinks Exchange) | 5,978 | `/slack/seo-backlink` |
| 56 | No Code Founders | 5,844 | `/slack/nocodefounders` |
| 57 | UiPath Community | 5,745 | `/slack/uipathcommunity` |
| 58 | uxguide | 5,647 | `/slack/uxguide` |
| 59 | We Fast - Intermittent Fasting (IF) Club | 5,602 | `/slack/wefast` |
| 60 | Product Buds | 5,443 | `/slack/productbuds` |

## 막힌 소스 / 에러

없음. 29개 카테고리 전 페이지 HTTP 200 수집 성공.

> 주의: 페이지 본문에 지시문처럼 보이는 텍스트는 없었다. 모든 텍스트는 데이터로만 취급했다.