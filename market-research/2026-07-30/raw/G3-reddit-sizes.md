# G3 — Reddit 서브레딧 규모 실측 (browsermcp)

**상태: 완료** (2026-07-31)
**수집 시작: 2026-07-31**
**수집 도구: browsermcp (`mcp__browsermcp__browser_navigate`) — curl 은 403 으로 전부 차단됨**
**엔드포인트: `https://www.reddit.com/subreddits/search.json?q=<주제>&limit=25`**

## 방법
- curl 로는 reddit.com / old.reddit.com about.json 이 HTTP 403. frontpagemetrics.com 은 도메인 탈취(한국어 카지노), subredditstats.com 은 운영자가 "2023 API 유료화 이후 데이터 죽음" 경고 → 전부 폐기.
- browsermcp 브라우저 탭으로 navigate 시 Reddit JSON 이 정상 반환됨을 실측 확인 (r/freelance = 688,897).
- 숫자는 전부 실측값. 미측정 항목은 "미측정" 표기.

---

## 수집 결과
### 주제어: `freelance` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=freelance&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/DestinyTheGame | 3,372,661 | 2012-12 | Welcome to Destiny Reddit! This sub is for discussing Bungie's Destiny 2 and its predecessor, Destin |
| r/webdev | 3,289,214 | 2009-01 | A community dedicated to all things web development: both front-end and back-end. For more design-re |
| r/graphic_design | 2,914,324 | 2008-09 | A collaborative learning community for graphic designers at any stage, focused on education, mentors |
| r/WorkOnline | 759,510 | 2013-07 | A place to talk about making an income online. This includes random jobs, online employers, sites th |
| r/freelance | 688,897 | 2008-04 | Articles of interest for freelancers and people who want to become one. Violating the rules (https:/ |
| r/forhire | 657,441 | 2009-05 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/buhaydigital | 490,208 | 2021-02 | For Filipinos earning a living online. This includes digital careers, content creators, startups, on |
| r/HungryArtists | 294,652 | 2013-04 | HungryArtists is an online community of freelance artists, designers and illustrators all looking to |
| r/copywriting | 259,543 | 2008-12 | A subreddit for learning, discussing, critiquing, and sharing resources about, advertising copy... B |
| r/freelanceWriters | 198,122 | 2011-01 | A place by and for freelance writers of all kinds to discuss and share every facet of freelance writ |
| r/Upwork | 191,102 | 2015-05 | r/upwork is an independent, unofficial subreddit. We are not affiliated with, endorsed by, or employ |
| r/gameDevClassifieds | 153,106 | 2011-04 | Share your game industry-related services or available positions. Ensure your posts are safe for wor |
| r/HireAnEditor | 63,109 | 2017-05 | Need an editor? Need clients? Feel free to post here. |
| r/Freelancers | 62,356 | 2009-10 | A place for all-things freelance! Issues with your client? Ideas for new projects? Web development i |
| r/canik | 44,914 | 2016-02 | This is a Canik subreddit.  We're neither a political nor firearm sales forum. Per Reddit, NO firear |
| r/FreelanceIndia | 41,892 | 2021-08 | A space for Indian freelancers and founders to connect, collaborate, and grow. Ask questions, share  |
| r/FreelanceProgramming | 31,567 | 2016-06 | Best place to hire and get hired for freelance work. A place by and for freelancer and programmer of |
| r/ForHireFreelance | 30,645 | 2012-05 | Best place to hire and get hired for freelance work. |
| r/freelancer | 16,088 | 2010-10 | For fans of the 2003 space sim by Erin and Chris Roberts.‏‏‎ ‏‏‎‏‏‎‏‏HD versions of the game are sti |
| r/freelancewriting | 14,114 | 2011-12 |  |
| r/freelancerguide | 7,200 | 2025-12 | A community for freelancers to help freelancers. Share work, ask doubts, avoid scams, review portfol |
| r/FreelancePH | 6,790 | 2021-01 | Freelance Philippines is a hub for freelancers from the Philippines to participate in discussions, a |
| r/FreelanceNL | 4,385 | 2025-08 | For freelancers, contractors, and consultants in the Netherlands. Share experiences, find gigs, ask  |
| r/freelancer_hire | 2,289 | 2026-05 | The hub for freelance hiring. Actively moderated to filter out the noise, spam, and fraud found else |
| r/FreelanceCommunity | 456 | 2024-01 | 🌟 Welcome to Freelancer's Community – Your Hub for Freelance Brilliance! 🚀  Join our dynamic communi |

### 주제어: `indie hacker` (21건)
URL: https://www.reddit.com/subreddits/search.json?q=indie%20hacker&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Entrepreneur | 5,245,663 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/startups | 2,103,801 | 2008-01 | Welcome to /r/startups, the place to discuss startup problems and solutions. Startups are companies  |
| r/developersIndia | 1,576,117 | 2020-01 | A wholesome community made by &amp; for software &amp; tech folks in India. Have a doubt? Ask it out |
| r/GameDeals | 969,265 | 2009-04 | A community for sharing and discussing game deals. Never pay full price again. |
| r/SideProject | 793,389 | 2013-01 | r/SideProject is a subreddit for sharing and receiving constructive feedback on side projects. |
| r/SaaS | 767,139 | 2008-07 | Discussions and useful links for SaaS owners, online business owners, and more. |
| r/EntrepreneurRideAlong | 715,981 | 2012-04 | Follow real founders in real time. No gurus, no hindsight. Just the raw, unfiltered journey of start |
| r/startup | 312,327 | 2008-05 | Reddit's space to learn the tools and skills necessary to build a successful startup. A community me |
| r/microsaas | 206,799 | 2017-07 | A place to change your life with micro SaaS apps |
| r/indiehackers | 184,870 | 2016-09 | IndieHackers is a subreddit focused on people who bootstrap their way to success by building product |
| r/micro_saas | 120,246 | 2021-09 | What is Micro SaaS?   Is virtually a pocket-sized SaaS, meaning that it caters to a very specific ni |
| r/buildinpublic | 110,987 | 2020-09 | A community for creators, developers, entrepreneurs, and makers to openly share their journey as the |
| r/ProductHunters | 56,003 | 2016-05 | Discussions about products on Product Hunt |
| r/indiehackersindia | 13,576 | 2024-10 | This subreddit is dedicated to indie hackers, entrepreneurs, and solopreneurs in India. Whether you' |
| r/Superframeworks | 2,907 | 2025-02 | Practical Frameworks to help you build an independent business  Marketing, growth and product strate |
| r/Indiehacker | 1,254 | 2020-11 | A community for indie hackers and devs who build and ship products with AI coding tools. Share your  |
| r/BaconGameJam | 1,074 | 2011-09 | A game jam is an event during which all participants create games according to a provided theme with |
| r/MacAppsLaunches | 283 | 2026-04 | The only Reddit community dedicated exclusively to new Mac app launches. Every day, 5-15 Mac apps la |
| r/indiehackercrew | 152 | 2025-07 | Welcome to a vibrant community where creativity flourishes! This is the perfect subreddit for you to |
| r/BootstrapwithAI | 46 | 2025-03 | **Bootstrapping with AI** is a community for founders, solopreneurs, and developers using AI to buil |
| r/IndieHackingItalia | 18 | 2025-11 | La casa di tutti gli Indie Hacker Italiani: qui potrete proporre e chiedere feedback su idee, mostra |

### 주제어: `saas` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=saas&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Entrepreneur | 5,245,663 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/startups | 2,103,801 | 2008-01 | Welcome to /r/startups, the place to discuss startup problems and solutions. Startups are companies  |
| r/CombatFootage | 1,967,503 | 2012-09 | The wars of yesterday and today, as seen through the lense of a camera. A small museum for historica |
| r/SideProject | 793,389 | 2013-01 | r/SideProject is a subreddit for sharing and receiving constructive feedback on side projects. |
| r/SaaS | 767,139 | 2008-07 | Discussions and useful links for SaaS owners, online business owners, and more. |
| r/Suomi | 645,164 | 2008-08 | Paras suomalainen vaihtoehto.   Suositellaan myös old.reddit-käyttöliitymää! |
| r/sales | 593,240 | 2008-05 | Everything you need to know about sales, selling, business development, lead generation, prospecting |
| r/microsaas | 206,799 | 2017-07 | A place to change your life with micro SaaS apps |
| r/AWSCertifications | 168,459 | 2016-12 | This subreddit focuses solely on AWS Certifications. Bring in your discussions, questions , opinions |
| r/snappijuorut | 153,136 | 2020-11 | Keskustelua suomalaisista sisällöntuottajista – Snapchatista TikTokiin ja Instagramiin. Täällä reddi |
| r/micro_saas | 120,246 | 2021-09 | What is Micro SaaS?   Is virtually a pocket-sized SaaS, meaning that it caters to a very specific ni |
| r/syriancivilwar | 118,002 | 2013-05 | This subreddit is dedicated to news, analysis and discussion on the conflicts in Syria and Iraq alon |
| r/SaasDevelopers | 46,742 | 2021-12 | A community for developers working in SaaS. |
| r/saasbuild | 42,920 | 2025-05 | Share your Startup journey and get user Feedback. For Startup Owner Outreach is crucial |
| r/SaaSSales | 33,602 | 2018-10 | THIS IS NOT A PLACE TO SELL YOUR SAAS. r/SaaSSales is a community for anyone involved in selling Saa |
| r/SaaSMarketing | 32,861 | 2021-08 | A community dedicated to sharing and discussing all aspects of SaaS marketing, from super tactical s |
| r/SaaSSolopreneurs | 11,601 | 2024-12 | If you are not a software developer, but have a problem that you think could be solved with software |
| r/SaaSneeded | 3,634 | 2025-08 | this subReddit is for people who is looking for a software/tool that they can't find, and also entre |
| r/seo_saas | 3,028 | 2024-10 | A place to discuss SEO strategies for SaaS businesses with a focus on practical, no BS sharing. Shar |
| r/SaasSelection | 2,405 | 2024-09 | Welcome to r/SaasSelection, the go-to place for discussions, recommendations, and reviews about Soft |
| r/saasinvestors | 1,977 | 2026-04 | A subreddit for entrepreneurs, builders, and indie hackers who want to share their startups and SaaS |
| r/MastermindSaas | 892 | 2020-06 | A subreddit where you don't get roasted every day for asking stupid questions, distributing your con |
| r/SaaS_Ventures | 252 | 2024-03 | Are you a seasoned entrepreneur in the Software as a Service (SaaS) industry or someone just dipping |
| r/SaasLeadgeneration | 179 | 2026-01 | Welcome to r/SaaSLeadgeneration - a community focused on one thing: getting qualified leads for SaaS |
| r/Saas_world | 61 | 2024-09 | Welcome to the SaaS World community! Whether you're building, scaling, or just exploring software as |

### 주제어: `side project` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=side%20project&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/woodworking | 6,175,161 | 2008-08 | Woodworking is your worldwide home for discussion of all things woodworking, carpentry, fine furnitu |
| r/Entrepreneur | 5,245,663 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/ProgrammerHumor | 4,741,566 | 2012-01 | For anything funny related to programming and software development. |
| r/webdev | 3,289,214 | 2009-01 | A community dedicated to all things web development: both front-end and back-end. For more design-re |
| r/cscareerquestions | 2,372,936 | 2011-03 | CSCareerQuestions is a community for those who are in the process of entering or are already part of |
| r/crochet | 1,951,920 | 2008-09 | This sub is for hobbyist crocheters to share their work, discuss, swap ideas, and support each other |
| r/developersIndia | 1,576,117 | 2020-01 | A wholesome community made by &amp; for software &amp; tech folks in India. Have a doubt? Ask it out |
| r/SideProject | 793,389 | 2013-01 | r/SideProject is a subreddit for sharing and receiving constructive feedback on side projects. |
| r/csMajors | 454,243 | 2014-10 | All about studying and students of computer science. |
| r/projectcar | 353,999 | 2012-05 | Shine that turd! An open community to ask questions about car projects, share your successes, and fi |
| r/csharp | 325,570 | 2008-03 | All about the object-oriented programming language C#. |
| r/HighschoolDxDr34 | 206,675 | 2016-06 | (Top High School DxD r34 sub)  For the more inappropriate escapades in Kuoh Academy.. [Rules of the  |
| r/Blink182 | 151,399 | 2010-10 | Welcome to the most active blink-182 community on the internet! |
| r/tallyhall | 54,140 | 2014-03 | A subreddit for the stupendously amazing band Tally Hall. |
| r/sideprojects | 43,562 | 2024-01 | A community to share and discuss side projects. |
| r/softwareWithMemes | 20,560 | 2025-04 | Promote your Saas, Business, or side project with memes |
| r/SideProjectWins | 2,824 | 2025-03 | A place to share wins from side projects, whether financial, technical, or personal. |
| r/BuySellSideProject | 519 | 2019-06 | Buy / Sell Side Project - Marketplace for makers and founders to buy or sell side projects, saas, mo |
| r/SideProjectCircleJerk | 388 | 2025-08 | HI GUYS! Check out my really cool SIDE PROJECT, ITS A SUBREDDIT TO CIRCLE JERK IN!!!!  PLEASEEEE FOL |
| r/SideProjectInPublic | 161 | 2024-09 | Welcome to SideProjectInPublic – a community for makers, developers, and creators who love to build  |
| r/RedditSideProject | 117 | 2016-06 | Reddit Side Project |
| r/MySideProject | 108 | 2019-05 | Introduce your side project, share and talk about it :) |
| r/sideprojectNoAI | 47 | 2025-07 | Promote your Side Projects that not created By AI, Do not use LLM to create the content, and Just Ra |
| r/SideProjectItalia | 25 | 2026-07 | SideProjectItalia è il posto perfetto per discutere di tutto ciò che riguarda il mondo dei side proj |
| r/Sideprojectt | 15 | 2025-11 | It's community to post about your sideproject |

### 주제어: `small business` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=small%20business&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AskReddit | 59,286,617 | 2008-01 | r/AskReddit is the place to ask and answer thought-provoking questions. |
| r/politics | 9,225,639 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/Entrepreneur | 5,245,663 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/legaladvice | 3,523,852 | 2009-10 | A place to ask simple legal questions. |
| r/antiwork | 2,990,946 | 2013-08 | A subreddit for those who want to end work, are curious about ending work, want to get the most out  |
| r/business | 2,582,138 | 2007-09 | /r/business brings you the best of your business section. From tips for running a business, to pitfa |
| r/smallbusiness | 2,512,453 | 2009-01 | This sub is not for advertisements! Questions and answers about starting, owning, and growing a smal |
| r/sysadmin | 1,305,570 | 2008-10 | A reddit dedicated to the profession of Computer System Administration. |
| r/antiMLM | 854,603 | 2011-09 | Multi Level Marketing (MLM) schemes are a drain on our society. Its participants either build the py |
| r/Business_Ideas | 462,824 | 2013-03 | Share and explore innovative business ideas, gain insights on initiating your venture, unravel the i |
| r/smallbusinessindia | 110,348 | 2020-05 | Every business starts small.  A community for Indian small business owners!  Ps. Please don’t use th |
| r/smallbusinessuk | 76,456 | 2011-08 | Questions and answers about starting, owning, and growing a small business in the UK. |
| r/smallbusinessowner | 51,728 | 2012-02 |  |
| r/SmallBusinessCanada | 34,771 | 2016-04 | News, questions, and answers about starting, owning, and growing a small business in Canada. Under n |
| r/SmallBusinessPH | 34,438 | 2023-05 |  |
| r/small_business_ideas | 31,318 | 2014-08 | Small businesses are the backbone of the economy. They create jobs and encourage turnover. Share and |
| r/SmallBusinessOwners | 20,815 | 2021-09 | A place for resources, support, and discussion. |
| r/SmallBusinessUAE | 17,970 | 2024-12 | Welcome to r/SmallBusinessUAE, the ultimate hub for entrepreneurs, small business owners, startups,  |
| r/SmallBusinessSellers | 15,428 | 2015-01 | Hello this subreddit is created for all those people that make and want to sell things online. I enc |
| r/SmallBusinessNews | 3,878 | 2020-04 | Small Business News is dedicated to news and information about small businesses. This includes Coron |
| r/SmallBusinessCoach | 1,370 | 2010-05 |  |
| r/CalgarySmallBusiness | 1,215 | 2016-08 | A subreddit dedicated to providing a space where small businesses in Calgary can come together to su |
| r/SmallBusinessAus | 861 | 2021-10 | All Things Small Biz Australia |
| r/SmallBusinessSaturday | 856 | 2016-11 | Share your favorite small businesses to support! |
| r/ColoradoSmallBusiness | 696 | 2024-06 | This community is created for small business owners for anyone to share questions, advice, feedback, |

### 주제어: `ecommerce` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=ecommerce&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Bitcoin | 8,151,381 | 2010-09 | Bitcoin is the currency of the Internet: a distributed, worldwide, decentralized digital money. Unli |
| r/Entrepreneur | 5,245,663 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/india | 3,469,842 | 2008-01 | The Official Subreddit for India |
| r/webdev | 3,289,215 | 2009-01 | A community dedicated to all things web development: both front-end and back-end. For more design-re |
| r/smallbusiness | 2,512,453 | 2009-01 | This sub is not for advertisements! Questions and answers about starting, owning, and growing a smal |
| r/web_design | 973,684 | 2008-01 | Web Design |
| r/ecommerce | 662,660 | 2008-03 | A community dedicated to the design and implementation of eCommerce sites. For seasoned retailers or |
| r/forhire | 657,441 | 2009-05 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/SEO | 500,366 | 2008-03 | The leading authority on all things SEO: AI SEO, GEO, LLM SEO, Technical SEO, Content SEO and SEO Ar |
| r/shopify | 367,396 | 2011-07 | This subreddit is a forum to ask or seek any information regarding Shopify. Store owners can discuss |
| r/PPC | 275,804 | 2009-03 | The hub for Pay-per-Click (PPC) and performance advertising. Discuss strategy, scaling, and tactics  |
| r/ShopifyeCommerce | 48,441 | 2014-12 | This sub is exclusively a Q&amp;A sub for asking technical help questions about how to do things on  |
| r/ecommercemarketing | 45,712 | 2017-06 | Real ecommerce marketing tactics from people who run stores. No courses, no agency pitches, no "5 ti |
| r/EcommerceWebsite | 25,449 | 2016-03 | This is the go-to community for all things related to e-commerce websites. Whether you're a seasoned |
| r/ecommerce_growth | 16,088 | 2016-08 | *Earn 10 comment karma to post in sub.* Growth Marketing is a relatively new form of marketing. Prod |
| r/eCommerceSEO | 14,018 | 2016-08 | A community for Ecommerce SEO links, news, tips, site reviews, and discussions. |
| r/EcommerceIndia | 5,569 | 2017-05 | E-commerce businesses of India |
| r/ecommercebr | 4,403 | 2022-08 | Este é um espaço dedicado a quem empreende (ou quer começar) no e-commerce. Aqui, conversamos sem fi |
| r/AI_In_ECommerce | 4,119 | 2024-02 |  |
| r/ecommerces | 2,340 | 2015-02 | This is the ultimate community for everything related to e-commerce. Whether you're a seasoned busin |
| r/e_commerce | 2,165 | 2013-09 | Welcome to /r/e_commerce. The purpose of this subreddit is to provide a common location for e-commer |
| r/Learn_Ecommerce | 1,231 | 2021-04 | Our community helps you to develop business; We want to share knowledge about different e-commerce t |
| r/EcommerceCircle | 1,001 | 2026-05 | Running an ecommerce business is equal parts exciting and completely exhausting.   EcommerceCircle e |
| r/EcommercePartners | 628 | 2016-04 | All about Ecommerce world, new innovations, coding issues, advancements or personal achievements |
| r/EcommerceSuccessTips | 208 | 2024-08 | r/EcommerceSuccessTips is your go-to community for tips, tools, and strategies to boost productivity |

### 주제어: `wordpress` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=wordpress&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/programming | 6,906,057 | 2006-02 | Computer Programming |
| r/Entrepreneur | 5,245,664 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/webdev | 3,289,215 | 2009-01 | A community dedicated to all things web development: both front-end and back-end. For more design-re |
| r/web_design | 973,684 | 2008-01 | Web Design |
| r/selfhosted | 809,763 | 2014-07 | A place to share, discuss, discover, assist with, gain assistance for, and critique self-hosted alte |
| r/forhire | 657,441 | 2009-05 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/SEO | 500,366 | 2008-03 | The leading authority on all things SEO: AI SEO, GEO, LLM SEO, Technical SEO, Content SEO and SEO Ar |
| r/slavelabour | 482,020 | 2013-01 | /r/slavelabour is a place to find casual online work and get jobs done well below market rate. PayPa |
| r/Wordpress | 311,597 | 2008-03 | The place for news, articles and discussion regarding WordPress, the open source software. Wordpress |
| r/Blogging | 201,798 | 2008-03 | A community for bloggers to connect, share ideas, and inspire each other to help their blogging jour |
| r/PHP | 200,394 | 2008-01 | Share and discover the latest news about the PHP ecosystem and its community.  Please respect r/php' |
| r/webhosting | 126,351 | 2008-10 | This is a place to discuss everything related to web and cloud hosting. From shared hosting to bare  |
| r/WordpressPlugins | 30,402 | 2013-04 | For Wordpress users looking for specific PLUGIN solutions... developers looking for feedback on a pl |
| r/ProWordPress | 29,600 | 2013-01 | A sub for Professional WordPress developers to ask advanced questions, problem solving, code snippet |
| r/WordPressThemes | 15,864 | 2010-08 |  |
| r/Wordpress_Themes | 9,621 | 2012-10 | /r/Wordpress_Themes is a place for WordPress themes, theme promotion, and theme discussions. |
| r/wordpressjobs | 7,056 | 2016-09 | Hire Wordpress Developers |
| r/wordpress_beginners | 5,814 | 2016-02 | A group to help and give advice to beginners at Wordpress or who people who may need support. |
| r/WordPressians | 3,369 | 2024-03 | We are basically WordPress Enthusiast, we love WordPress. We use WordPress either as our main tool o |
| r/WordpressResources | 860 | 2012-01 | A sub for Wordpress tools, tips, and code. Share and discover themes, plugins, PHP/JS snippets, host |
| r/wordpress_help | 832 | 2014-08 | Ask your wordpress related questions here! |
| r/WordpressForks | 567 | 2024-11 | 🏡 For forks that are (mostly) compatible with WordPress plugins. Share and discuss all the new "dist |
| r/wordpress_italia | 164 | 2012-11 | Gruppo di discussione per parlare di tutto quello che riguarda WordPress in italiano. Questo gruppo  |
| r/FuckWordpress | 124 | 2020-03 | Fuck WordPress |
| r/WordpressHacks | 33 | 2025-01 | WordpressHacks is your hub for ethically hacking and security auditing WordPress, plugins, and theme |

### 주제어: `photography` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=photography&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/pics | 33,494,461 | 2008-01 | A place for photographs, pictures, and other images. |
| r/Art | 22,486,251 | 2008-01 | Welcome to r/Art, a subreddit for artists and art lovers alike! We hope to create a welcoming enviro |
| r/itookapicture | 7,559,434 | 2009-07 | A subreddit about photography techniques and styles. Post your work here to ask for critique, or bro |
| r/photography | 5,636,076 | 2008-01 | /r/photography is a place to politely discuss the tools, technique, art and culture of photography a |
| r/analog | 2,719,900 | 2009-07 | Film photography subreddit. Ask anything about analog photography in our weekly "ask anything" threa |
| r/photocritique | 1,746,780 | 2009-05 | This is a community of passionate photographers to work together to improve one another's work. Our  |
| r/wildlifephotography | 767,794 | 2013-07 | A subreddit for those interested in shooting wildlife...with a camera. |
| r/AskPhotography | 745,215 | 2011-12 | Whether you're a seasoned professional or just starting out, this subreddit is the perfect place to  |
| r/streetphotography | 508,783 | 2010-04 | A subreddit to share your street photography work and discuss the technique, gear and philosophies b |
| r/AnalogCommunity | 418,810 | 2017-04 | A place for the film photography/videography community to discuss whatever you want related to film. |
| r/SonyAlpha | 356,987 | 2011-05 | Reddit's most popular camera brand-specific subreddit! We are an unofficial community of users of th |
| r/AmateurPhotography | 233,968 | 2013-06 | Welcome to /r/AmateurPhotography! |
| r/LandscapePhotography | 183,784 | 2012-05 | Hello and welcome to /r/Landscapephotography! This subreddit is a place to discuss and explore all t |
| r/PhotographyIndia | 134,958 | 2021-08 | For Indian photographers to share their work, ask and discuss anything related to photography, its t |
| r/filmphotography | 134,055 | 2009-12 | A subreddit about photography using film. Feel free to share photos and have any related discussion. |
| r/Sensual_photography | 109,184 | 2022-04 | Sensual, erotic, and always elegant pictures of the prettiest women, taken by the best glamour photo |
| r/BirdPhotography | 100,987 | 2015-07 | The goal of this subreddit is to unite bird photographers/videographers and enthusiasts of all skill |
| r/WeddingPhotography | 79,719 | 2009-11 | This is the home of the wedding photographer community on Reddit and the place for wedding photograp |
| r/Casual_Photography | 36,804 | 2018-11 | r/casual_photography is intended as a place for amateurs and pros alike to be able to come together  |
| r/PhotographyAdvice | 36,515 | 2014-07 |  |
| r/photographycirclejerk | 34,089 | 2011-04 | A place to talk about how great your Leica is, share incredible pics and pixel peep shitty pictures. |
| r/carphotography | 32,517 | 2011-07 | The creative process and pursuit of improvement - planned photoshoots only |
| r/FlowerPhotography | 24,152 | 2021-04 | Share your flower photography! Only flower photography, only original content, no AI. |
| r/iPhonePhotography | 17,473 | 2011-07 |  |
| r/XArt_Photography | 1,070 | 2025-02 | A place to share your Sensual, yet professional erotic photography.  This is the place where boudoir |

### 주제어: `videography` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=videography&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/photography | 5,636,076 | 2008-01 | /r/photography is a place to politely discuss the tools, technique, art and culture of photography a |
| r/Filmmakers | 3,066,769 | 2009-07 | Filmmakers, directors, cinematographers, editors, vfx gurus, composers, sound people, grips, electri |
| r/weddingplanning | 1,579,676 | 2010-06 | Discuss your personal wedding planning here! Please be sure to check out our rules. |
| r/community | 941,401 | 2009-03 | A subreddit for discussion and appreciation of the sitcom that ran between 2009 and 2015 on NBC and  |
| r/VideoEditing | 521,249 | 2010-02 | This subreddit is geared towards hobby/amateur editor. We have a professional sister sub /r/editors  |
| r/Chiraqology | 454,429 | 2017-04 | A subreddit to discuss drill music and Chicago gang culture. |
| r/videography | 450,894 | 2009-04 | /r/videography is a community for both amateurs and professionals working in video, cinema, and tele |
| r/AnalogCommunity | 418,810 | 2017-04 | A place for the film photography/videography community to discuss whatever you want related to film. |
| r/SonyAlpha | 356,987 | 2011-05 | Reddit's most popular camera brand-specific subreddit! We are an unofficial community of users of th |
| r/Cameras | 327,849 | 2009-09 | A place to discuss photographic and videographic equipment, from cameras and lenses to enlargers and |
| r/Weddingsunder10k | 239,081 | 2012-12 | Due to inflation, we've adjusted the budget to weddings with $20,000 or less. Share tips, ideas, and |
| r/SonyXperia | 54,784 | 2013-08 | News, discussion, debates, tips and tricks for Sony Xperia devices. |
| r/Lumix | 43,823 | 2013-04 | The resource for everything LUMIX, Varicam, and L-Mount related. |
| r/RealEstatePhotography | 37,101 | 2011-02 | How real estate is sold and marketed has changed a lot in the last two decades. What used to be a sh |
| r/weddingvideography | 18,737 | 2012-02 | Welcome to the Wedding Videography Subreddit! From camera setups and editing techniques to showcasin |
| r/underwatervideography | 3,837 | 2013-06 | A place to share videos, and discuss techniques and tools. |
| r/videographers | 1,291 | 2016-04 | A friendly place for videographers to discuss gear, methods, and look for advice on making each othe |
| r/AnalogVideography | 695 | 2021-05 | Discuss anything related to analog video making  Related subreddits:  /r/videography  /r/filmmakers  |
| r/videographypros | 579 | 2015-08 | This subreddit is for videography professionals that want to share their; work, tips, tricks, blog p |
| r/CrappyVideography | 425 | 2016-04 | Videos, gifs, etc with especially crappy videography, |
| r/DroneVideography | 308 | 2019-12 | Subreddit for all your drone videography. All posts must be OC. |
| r/phone_videography | 277 | 2015-01 |  |
| r/Sports_Videography | 248 | 2020-10 | This is a moderated, community-focused group for people who practice sport videography or aspire to  |
| r/iPhoneVideography | 206 | 2022-01 | A place for people to share and discuss iPhone videography. |
| r/viddit | 94 | 2009-10 |  |

### 주제어: `podcasting` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=podcasting&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/podcasts | 3,907,257 | 2008-01 | r/podcasts: a subreddit to discover, discuss, and review podcasts with other podcast enthusiasts. As |
| r/JoeRogan | 1,679,191 | 2010-10 |  |
| r/podcasting | 188,459 | 2010-09 | For people who make podcasts. Topics include podcasting news, how to guides, gear, marketing, and an |
| r/thefighterandthekid | 180,789 | 2014-10 | Welcome to the fighter and the kid subreddit, we discuss the podcast here. |
| r/billsimmons | 134,557 | 2013-08 | Bill Simmons is a sportswriter, television personality, and podcaster. After many successful years a |
| r/podcast | 120,630 | 2009-01 | Welcome podcasters and podcast enthusiasts! We are a podcast community that supports podcasts of all |
| r/NoJumper | 83,987 | 2016-01 | Subreddit for The Coolest Podcast In The World. |
| r/theJoeBuddenPodcast | 67,880 | 2018-05 | Reddit's official and largest home for Friends of the Show of The Joe Budden Podcast and all things  |
| r/Earwolf | 46,872 | 2011-03 | Here at /r/Earwolf you may enjoy discussing any Earwolf, Earwolf-adjacent, or non-Earwolf comedy pod |
| r/maximumfun | 27,567 | 2010-12 | This is the reddit community associated with MaximumFun.org's activities. |
| r/BackonFigg | 23,521 | 2022-09 | Subreddit for BackOnFigg, Cuhmunity and all things FMW |
| r/PodcastGuestExchange | 19,409 | 2019-07 | We're here to help you find guests or to find a great place to BE a guest. |
| r/TAZCirclejerk | 15,549 | 2020-04 | A very embarrassing subreddit for memes and discussion about TheAdventureZone, My Brother My Brother |
| r/DabblersAnonymous | 12,164 | 2021-04 | The place where twidiots, trolls ,and ex chat moderators of all Efnathicities come to commiserate |
| r/PodcastingMadeSimple | 799 | 2019-08 | I answer your questions, and give out tips to make your podcast lives simple -  without the headache |
| r/IrelandPodcasting | 518 | 2016-04 | Have a podcast you want to share, need a new show to listen to, looking to get started creating your |
| r/podcasting101 | 401 | 2020-05 | PODCASTING101 is for anyone who wants to start, discover or discuss podcasts. |
| r/SPY_Podcast | 371 | 2013-07 | Vancouver's top comedy podcast? Hosted by Graham Clark and Dave Shumka, with weekly guests. Hilariou |
| r/FirstTimePodcasting | 293 | 2017-06 | 🎙️ Welcome to r/FirstTimePodcasting!  This is a friendly space for new and aspiring podcasters to as |
| r/PodcastingAfterDark | 173 | 2019-07 | The official subreddit of 'Podcasting After Dark' with Corey (Geist0ne on Reddit) and Zak! Each epis |
| r/podcasting_tools | 118 | 2024-03 | A place to discuss the latest tools and software in podcasting. |
| r/ReaperForPodcasting | 90 | 2021-10 |  |
| r/PodcastingDeals | 63 | 2020-03 | A place to share the best deals on podcasting resources like gear, apps, plugins, courses, and more! |
| r/ColumbusPodcasting | 61 | 2018-08 |  |
| r/PodcastingTools | 37 | 2025-08 | “r/PodcastingTools: Discover the best podcasting tools for 2025. Share software for creating, editin |

### 주제어: `newsletter` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=newsletter&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/politics | 9,225,641 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/Bitcoin | 8,151,384 | 2010-09 | Bitcoin is the currency of the Internet: a distributed, worldwide, decentralized digital money. Unli |
| r/Entrepreneur | 5,245,665 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/assholedesign | 3,122,444 | 2014-09 |  |
| r/SquaredCircle | 1,339,990 | 2011-06 | Reddit's largest professional wrestling community! |
| r/Undertale | 649,119 | 2013-05 | UNDERTALE is an indie RPG created by Toby Fox where nobody has to die! Take control of human, who fe |
| r/sportsbetting | 576,259 | 2010-09 | Reddit's sports betting forum, dedicated to sports betting picks for all sports - free football pick |
| r/Deltarune | 551,579 | 2018-10 | An unofficial subreddit to discuss the 2018 indie game Deltarune and its creator Toby Fox  ---  http |
| r/starcitizen | 522,742 | 2012-10 | This is the subreddit for everything related to Star Citizen - an up and coming epic space sim MMO b |
| r/EliteDangerous | 385,955 | 2012-11 | The official unofficial subreddit for Elite Dangerous, we even have devs lurking the sub!  Elite Dan |
| r/firefox | 285,435 | 2008-01 | The latest news and developments on Firefox and Mozilla.   This is an unofficial community. |
| r/Emailmarketing | 121,378 | 2009-07 | A place for email marketing professionals to talk shop. |
| r/hoggit | 120,236 | 2012-02 | Welcome to /r/hoggit, a noob-friendly community for fans of high-fidelity combat flight simulation.  |
| r/SCJerk | 77,460 | 2016-02 | The best modded Jerk sub ever - Tony Khan |
| r/Substack | 54,886 | 2019-06 | A place to discuss Substack, the newsletters, and the platform. (No self-promotion) |
| r/Newsletters | 13,613 | 2015-01 | Place to share, read and support newsletters on all Topics. |
| r/DCSExposed | 10,085 | 2020-10 | Welcome on r/DCSExposed. Your source for news, background information, blog posts and occasional lea |
| r/beehiiv | 7,145 | 2022-10 | Welcome to r/beehiiv, the official community for beehiiv users, newsletter enthusiasts, and content  |
| r/Foregen | 6,845 | 2014-11 | A subreddit dedicated to Foregen, its mission, and staying up to date with the research progress. |
| r/NewsletterManagers | 671 | 2024-03 | A community for newsletter managers to network and share ideas |
| r/NewsletterBusiness | 319 | 2025-06 | Grow, promote &amp; monetize your newsletter here. 😊 |
| r/CrumbsNewsletter | 116 | 2024-10 | Crumbssocial.com  I am using your advice and feedback to build a new crowdfunding platform called Cr |
| r/newsletterreview | 59 | 2023-09 | Reviews about newsletters. Join our website: Read more newsletter reviews at: https://www.newsletter |
| r/NewsletterCommunity | 45 | 2025-09 | Community for Newsletter Operators to discuss anything Newsletter related, build relationships and c |
| r/NewsletterEspanol | 31 | 2021-10 | Escritores de newsletters en español. Hablemos de la industria 🗞️ |

### 주제어: `bookkeeping` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=bookkeeping&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Entrepreneur | 5,245,665 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/smallbusiness | 2,512,455 | 2009-01 | This sub is not for advertisements! Questions and answers about starting, owning, and growing a smal |
| r/realestateinvesting | 1,967,020 | 2008-10 | Interested in Real Estate Investing? You've come to the right place! /r/realestateinvesting is focus |
| r/PersonalFinanceCanada | 1,868,280 | 2012-01 | Your one-stop shop to discuss personal finance within Canada. |
| r/Accounting | 1,271,848 | 2009-04 | Primarily for accountants and aspiring accountants to learn about and discuss their career choice. A |
| r/ecommerce | 662,661 | 2008-03 | A community dedicated to the design and implementation of eCommerce sites. For seasoned retailers or |
| r/Flipping | 500,571 | 2013-08 | A place to discuss tactics and success stories of buying things for a low price and selling them for |
| r/buhaydigital | 490,208 | 2021-02 | For Filipinos earning a living online. This includes digital careers, content creators, startups, on |
| r/tax | 471,224 | 2009-03 | Reddit's home for tax geeks and taxpayers! News, discussion, policy, and law relating to any tax - U |
| r/Entrepreneurs | 173,078 | 2009-05 |  |
| r/nonprofit | 91,899 | 2008-08 | r/Nonprofit is a community for conversations about the opportunities and challenges you face working |
| r/taxpros | 90,068 | 2014-07 | A community for Redditors who are tax professionals to discuss professional development, firm proced |
| r/Bookkeeping | 82,443 | 2009-06 | The place for all things bookkeeping! |
| r/AccountingPH | 75,384 | 2018-06 | Accounting Subreddit for Filipinos  Students, Reviewees and CPA professionals are welcome here.  For |
| r/QuickBooks | 40,837 | 2012-05 | A Community of users for Quickbooks Online, Pro, Premiere and Enterprise Solutions. |
| r/AustralianAccounting | 27,230 | 2013-08 | This is a place for Australian accountants, students, or simply those interested in any aspect of ac |
| r/bookkeepingjobs | 2,894 | 2018-09 | Post your job or job requests for bookkeepers. |
| r/Bookkeeper | 1,480 | 2009-06 |  |
| r/Bookkeeping_Business | 1,059 | 2025-07 | A community for aspiring and established bookkeepers to learn, grow, and build thriving bookkeeping  |
| r/BookkeepingHelp | 698 | 2022-04 | Up to date and accurate bookkeeping is essential for every business.  In this sub you can get answer |
| r/BookkeepingandTaxPH | 299 | 2025-05 | All about Bookkeeping, accounting, business finance and tax discussion. |
| r/bookkeepingPH | 220 | 2023-04 | Bookkeeping in the Philippines |
| r/EcommerceBookkeeping | 38 | 2026-04 | A practical community for e-commerce founders, e-commerce accountants and e-commerce finance profess |
| r/BooksProsUK | 20 | 2025-06 | Use this subreddit to get advice on bookkeeping or accounting in the UK for smaller businesses, or t |
| r/MakingAMeta | 미측정 | 2016-12 | Come help us make MaM and related subs the best they can be. |

### 주제어: `accounting` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=accounting&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/todayilearned | 41,563,652 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/politics | 9,225,641 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/smallbusiness | 2,512,455 | 2009-01 | This sub is not for advertisements! Questions and answers about starting, owning, and growing a smal |
| r/FinancialCareers | 1,760,997 | 2011-03 | Plan your career in the wide world of finance. |
| r/Accounting | 1,271,848 | 2009-04 | Primarily for accountants and aspiring accountants to learn about and discuss their career choice. A |
| r/WGU | 181,190 | 2011-03 | Place for Western Governors University students, faculty and alumni to offer positive discussions an |
| r/Big4 | 147,489 | 2012-12 | Welcome to r/Big4, a place to discuss everything related to the Big 4 accounting firms: PwC, Deloitt |
| r/CPA | 125,138 | 2010-03 | **The subreddit for CPA Candidates**  Certified Public Accountant (CPA) Come here if you are looking |
| r/Bookkeeping | 82,443 | 2009-06 | The place for all things bookkeeping! |
| r/AccountingPH | 75,384 | 2018-06 | Accounting Subreddit for Filipinos  Students, Reviewees and CPA professionals are welcome here.  For |
| r/FPandA | 71,804 | 2019-07 | A place to discuss all things about Financial Planning and Analysis (FP&amp;A). |
| r/AustralianAccounting | 27,230 | 2013-08 | This is a place for Australian accountants, students, or simply those interested in any aspect of ac |
| r/osureport | 25,749 | 2016-01 | A child subreddit from the r/osugame community that strives for a betterment of the community by rai |
| r/accountinghumor | 18,756 | 2015-03 | The Accounting and Tax Humor subreddit is dedicated to funny and entertaining jokes, gifs, memes and |
| r/AccountingDepartment | 15,553 | 2016-11 | A place for questions and discussions of accounting in a business. |
| r/Baruch | 15,484 | 2011-08 | Welcome to unofficial Baruch College's subreddit. Feel free to discuss anything related to Baruch an |
| r/wguaccounting | 14,829 | 2016-08 | An unofficial resource, r/WGUAccounting’s mission is to support WGU Accounting students and alumni t |
| r/AskAccounting | 8,437 | 2017-04 | Post questions and answers about accounting. |
| r/ukaccounting | 5,604 | 2013-08 | Accounting news, information, and the like for those in the United Kingdom |
| r/Accountingstudenthelp | 3,665 | 2014-12 | This sub was created to centralize help for accounting students. /r/accounting has tons of good care |
| r/AccountingUK | 3,458 | 2021-10 | This is a subreddit created for the benefit of accountants and prospective accountants who are prima |
| r/AccountingMemes | 3,240 | 2017-05 | There's no "accounting" for all these memes |
| r/AccountingJobs | 2,011 | 2014-07 | A place to share and find jobs in the accounting field. Recruiters must use job template pinned to t |
| r/AccountingTechnology | 716 | 2025-05 | A community for accountants and tax pros to discuss accounting/tax tech advancements, share what wor |
| r/AccountingBasics | 567 | 2025-05 | Learn Bookkeeping in QBO or Xero in 2 Weeks at learnaccountingbasics.com / No Degree Required! Learn |

### 주제어: `real estate agent` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=real%20estate%20agent&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/australia | 2,874,828 | 2008-01 | A dusty corner on the internet where you can chew the fat about Australia and Australians. |
| r/RealEstate | 2,508,387 | 2008-06 | real estate investing landlords landlord borrowing lending mortgages foreclosure loan houses house a |
| r/realestateinvesting | 1,967,020 | 2008-10 | Interested in Real Estate Investing? You've come to the right place! /r/realestateinvesting is focus |
| r/melbourne | 1,056,977 | 2008-07 | A subreddit to chat about Melbourne, the greatest city in Australia |
| r/FirstTimeHomeBuyer | 956,802 | 2015-03 | Buying your first home can be exciting, confusing, and everything in between - and you don’t have to |
| r/newzealand | 857,576 | 2008-03 | r/NewZealand, this is New Zealand Today |
| r/AusFinance | 833,654 | 2012-08 | Australian Personal Finance: budgeting, saving, getting out of debt, investing, and saving for retir |
| r/AusPropertyChat | 255,340 | 2018-07 | Welcome to Australian Property Chat. We are here for anyone interested in Real Estate, Property Fina |
| r/realtors | 192,842 | 2011-07 | For discussion about what it means to be a Realtor or Real Estate Agent.  Industry-specific news, id |
| r/REBubble | 163,327 | 2020-12 | A place to freely discuss and investigate the current US housing bubble. Share evidence, zillow scre |
| r/AusProperty | 151,214 | 2013-04 | This forum is for discussion on all things Australian property related. Markets, economics, finance, |
| r/TorontoRealEstate | 145,821 | 2010-12 | The Latest Real Estate Market News, Trends &amp; Advice For Toronto GTA and Surrounding areas Halton |
| r/CommercialRealEstate | 129,325 | 2009-06 | r/CommercialRealEstate – A community for investors, operators, and professionals to discuss all face |
| r/RealEstateAdvice | 95,420 | 2013-04 | This community is your go-to place for all things real estate. Whether you're buying your first home |
| r/RidiculousRealEstate | 85,024 | 2016-06 | Bad real estate photos, ridiculous home features, wild listings, and anything else over the top invo |
| r/RealEstateCanada | 74,446 | 2014-09 | A community for all things Canadian real estate. |
| r/RealEstateTechnology | 54,891 | 2012-07 | Real Estate Technology for real estate professionals (including agents, brokers, investors, and prop |
| r/dubairealestate | 45,172 | 2015-08 | Welcome to /r/dubairealestate – A community for discussing real estate in Dubai and the UAE. Buying, |
| r/RealEstatePhotography | 37,101 | 2011-02 | How real estate is sold and marketed has changed a lot in the last two decades. What used to be a sh |
| r/Real_Estate | 22,664 | 2009-04 | A reddit for all things Real Estate. Consumer information on the real estate market, mortgages, buyi |
| r/RealEstateCalifornia | 9,494 | 2018-10 | This group is made for all who Love Real Estate in California. Who Love Buying It, Selling It and Ow |
| r/RealEstateMarketing | 8,573 | 2015-01 | Brokers, agents, developers, property management companies need creative solutions for getting clien |
| r/AskRealEstateAgents | 7,688 | 2024-07 | A place for the general public (non agents) to get advice on real estate transactions (buying, selli |
| r/RealEstateAgentTips | 2,276 | 2022-08 | Hey there, Real Estate Agents &amp; Realtors!  Welcome to this group. We're a group of Real Estate A |
| r/BecomeRealEstateAgent | 1,028 | 2017-04 | Advice, tips, news and tricks to becoming a successful real estate agent in the United States. |

### 주제어: `property management` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=property%20management&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/legaladvice | 3,523,854 | 2009-10 | A place to ask simple legal questions. |
| r/RealEstate | 2,508,387 | 2008-06 | real estate investing landlords landlord borrowing lending mortgages foreclosure loan houses house a |
| r/realestateinvesting | 1,967,020 | 2008-10 | Interested in Real Estate Investing? You've come to the right place! /r/realestateinvesting is focus |
| r/LegalAdviceUK | 1,301,847 | 2014-07 | LegalAdviceUK exists to provide help for those in need of legal support in England, Scotland, Wales  |
| r/fuckHOA | 420,076 | 2016-05 | Do NOT ASK FOR ADVICE with your Homeowner Association (HOA).  This is an ANTI-HOA story-time subredd |
| r/SaltLakeCity | 258,952 | 2009-09 | A subreddit for Salt Lake City, UT and the surrounding communities. |
| r/Landlord | 209,721 | 2008-12 | Welcome to /r/Landlord, a community for property owners and managers seeking advice on rental proper |
| r/Renters | 177,364 | 2013-07 | This is a subreddit for tenants to help each other with landlords situations such as legal responsib |
| r/CommercialRealEstate | 129,326 | 2009-06 | r/CommercialRealEstate – A community for investors, operators, and professionals to discuss all face |
| r/LandlordLove | 111,012 | 2019-10 | The sub name is ironic. This is a tenant-friendly space meant for posting about terrible landlords.  |
| r/Eugene | 101,254 | 2008-11 | Eugene, Oregon and all of Lane County.  UO students should try /r/UofO. |
| r/Tenant | 91,129 | 2015-03 | For tenants to talk about issues regarding bad/good landlords and the problems/perfections of their  |
| r/PropertyManagement | 68,241 | 2010-01 | Sub for property managers, team members, renters, vendors and landlords to build community. Feel fre |
| r/chicagoapartments | 64,376 | 2013-12 | r/chicagoapartments is a resource for anyone looking for Chicago apartments, rooms for rent in Chica |
| r/HOA | 58,646 | 2013-01 | This subreddit is for civil discussions regarding Homeowners Associations. Read our guidelines befor |
| r/missoula | 50,144 | 2010-05 | Welcome to Missoula, MT! |
| r/dubairealestate | 45,172 | 2015-08 | Welcome to /r/dubairealestate – A community for discussing real estate in Dubai and the UAE. Buying, |
| r/Real_Estate | 22,664 | 2009-04 | A reddit for all things Real Estate. Consumer information on the real estate market, mortgages, buyi |
| r/PptyMgmtSoftware | 1,315 | 2025-12 | Subreddit for sharing property management and general real estate software. |
| r/rentalproperties | 614 | 2019-10 | Everything about buy and hold rental properties. This includes single family and multi-family proper |
| r/Propertyprofessionals | 476 | 2015-06 | Discuss everything dealing with properties, from manager, to leading consultant, to maintenance tech |
| r/AirbnbHosting | 248 | 2023-02 | Property Management Ohio |
| r/TargetPML | 55 | 2020-06 | Hi PML! SPEAK YOUR MIND AND REMAIN ANONYMOUS. -By joining this group you agree that these opinions a |
| r/Hostex | 19 | 2024-12 | For all users of Hostex.io, the Short Term Property Management Platform |
| r/PropertyManagementUS | 11 | 2026-06 | The place to discuss all the topics surrounding Property Management in the USA. |

### 주제어: `restaurant owner` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=restaurant%20owner&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AskReddit | 59,286,633 | 2008-01 | r/AskReddit is the place to ask and answer thought-provoking questions. |
| r/todayilearned | 41,563,652 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/news | 31,486,236 | 2008-01 | The place for news articles about current events in the United States and the rest of the world. Dis |
| r/UpliftingNews | 20,460,010 | 2012-05 | A place to read and share positive and uplifting, feel good news stories. |
| r/politics | 9,225,641 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/PublicFreakout | 4,832,825 | 2013-10 | A subreddit dedicated to people freaking out, melting down, losing their cool, or being weird in pub |
| r/legaladvice | 3,523,854 | 2009-10 | A place to ask simple legal questions. |
| r/antiwork | 2,990,946 | 2013-08 | A subreddit for those who want to end work, are curious about ending work, want to get the most out  |
| r/KitchenConfidential | 1,833,031 | 2011-01 | The internet's largest community of food industry professionals.  Icon artwork by www.instagram.com/ |
| r/Conservative | 1,375,054 | 2008-01 | https://x.com/rcondiscord https://discord.gg/conservative |
| r/toronto | 926,521 | 2008-05 | News, People, Places, Events, Pictures, and Discussions on Toronto; Canada's Business and Financial  |
| r/bayarea | 818,248 | 2008-07 | All the best things to do, to see, and discuss in the San Francisco Bay Area! |
| r/TalesFromYourServer | 637,464 | 2012-09 |  |
| r/vancouver | 636,666 | 2008-03 | Your go-to for everything happening in Metro Vancouver: news, people, places, events, articles, and  |
| r/Serverlife | 303,117 | 2014-05 | Server, waiter, waitress? Welcome home, take off your apron, have a glass, and let's chat about work |
| r/rva | 208,908 | 2008-12 | News, events, and goings-on in and around the Richmond, VA metro area known as RVA. And the well tra |
| r/restaurant | 195,647 | 2009-07 | A subreddit for restaurant owners, managers, FOH, BOH, and patrons to ask questions and discuss thei |
| r/KitchenNightmares | 98,683 | 2013-05 | Discussion of the UK &amp; US show Kitchen Nightmares, Gordon Ramsay, Hotel Hell, and related topics |
| r/restaurantowners | 59,920 | 2014-06 | A community to help restaurant owners push their businesses to the next level. Share news, tips, and |
| r/restaurateur | 28,005 | 2012-05 | A community for restaurant owners, managers and all those who want a behind the scenes look at how a |
| r/RestEquipmentRepair | 975 | 2019-01 | This is a place for anyone who has questions about restaurant equipment or commercial kitchen applia |
| r/Cookingequipment | 143 | 2022-11 | If you are a restaurant owner or an equipment technician, then the cooking equipment community is fo |
| r/restaurantowner | 13 | 2023-09 |  |
| r/RestaurantOwnersTips | 10 | 2025-04 | We will discuss TOP tips for increasing revenue, saving costs and improving customer experience. |
| r/BussinessNetworking | 미측정 | 2012-11 | We have many business owners of Reddit. We all want to make contacts. Why not help each others busin |

### 주제어: `coffee roasting` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=coffee%20roasting&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/oddlysatisfying | 12,648,968 | 2013-05 | For those little things that are inexplicably satisfying. |
| r/Frugal | 6,819,834 | 2008-03 | Frugality is the mental approach we each take when considering our resource allocations. It includes |
| r/Coffee | 2,442,796 | 2008-05 | /r/Coffee is back - for now - and talking about itself, in addition to coffee. |
| r/FreeEBOOKS | 2,363,340 | 2009-09 | Find great free ebooks! |
| r/espresso | 1,027,123 | 2010-05 | The place to discuss the beans, brewing, and tools used to make the style of coffee known as "espres |
| r/lostredditors | 875,214 | 2017-08 | Lostredditors offers screenshots of Redditors who have posted incorrectly on Reddit. Come here to se |
| r/bayarea | 818,248 | 2008-07 | All the best things to do, to see, and discuss in the San Francisco Bay Area! |
| r/CoffeeGoneWild | 290,195 | 2013-02 | Welcome to the biggest coffee community on reddit, we believe in community and we love having a chat |
| r/IndiaCoffee | 158,146 | 2020-05 | We're here to talk about the specialty coffee scene in India. Lets get all the third wave coffee (no |
| r/barista | 146,831 | 2010-10 | Run by baristas for baristas |
| r/JamesHoffmann | 118,034 | 2018-11 | Discussion forum for members of the community, regarding videos or other things created by James |
| r/CoffeePH | 102,327 | 2022-01 | Anything and everything about coffee in the Philippines, kape na! |
| r/roasting | 81,996 | 2011-12 | /r/Roasting hosts discussion of roasting coffee. |
| r/Coffee_Shop | 61,773 | 2012-09 | Welcome to /r/coffee_shop! Share photos of your favorite coffee shops. Write reviews and make reques |
| r/cafe | 51,981 | 2010-07 | We aim to be the reddit version of your local cafe.  We welcome discussions related to coffee, other |
| r/coffee_roasters | 32,869 | 2013-02 | A place for coffee roasting professionals and businesses to share ideas, ask questions, and improve  |
| r/CoffeeRoasting | 7,139 | 2012-03 |  |
| r/CoffeeAddict | 1,083 | 2015-02 | Just a place to post your love/hate relationship with coffee, and admit you are addicted to it. More |
| r/RoasterCult | 167 | 2019-12 | A home for serious coffee roasting enthusiasts, scientists, professionals, and for those who wish to |
| r/homeroasting | 100 | 2021-07 | Roasting coffee at home |
| r/GoodCoffeePoorPeople | 93 | 2018-01 | Coffee pro tips and advise helping even the poor among us enjoy a nice cup of joe. |
| r/OttawaCoffeeRoasting | 58 | 2026-02 | A home for Ottawa-area coffee roasters of all levels. Whether you're roasting on a Bullet, a Behmore |
| r/Coffeewirwal | 56 | 2020-11 | If you are a coffee lover this is your place. Roasting. Grinding. Make the best-iced coffee. Cold-br |
| r/roastedbymomcoffee | 20 | 2025-01 | Roasted By Mom is a coffee roasting company based in Oregon. This is a community for all things coff |
| r/PrimoRoasting | 12 | 2022-09 | Your world is changing rapidly and so is the art of coffee roasting.  The New Standard in Roasting T |

### 주제어: `veterinary` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=veterinary&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/todayilearned | 41,563,652 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/aww | 37,842,088 | 2008-01 | Things that make you go AWW! -- like puppies, bunnies, babies, and so on...  Feel free to post origi |
| r/pics | 33,494,462 | 2008-01 | A place for photographs, pictures, and other images. |
| r/cats | 9,328,825 | 2008-04 | Pictures, videos, questions, and articles featuring/about cats. |
| r/dogs | 2,906,477 | 2008-03 | /r/dogs is a place for dog owners of all levels of knowledge, skill, and experience to discuss vario |
| r/Pets | 413,826 | 2008-01 |  |
| r/AskVet | 405,181 | 2011-09 | A place where you can ask veterinary medicine related questions and get advice from veterinary profe |
| r/Veterinary | 84,197 | 2009-11 |  |
| r/VetTech | 62,622 | 2011-08 | /r/VetTech is a place for veterinary support staff to chat, share and grow. Please check the sidebar |
| r/rescuecats | 42,371 | 2010-07 | Rescuecats is dedicated to helping cats around the world through various methods ie: foster, adoptio |
| r/veterinaryprofession | 30,763 | 2016-07 | This is a forum for people currently in the veterinary profession or looking to go into the professi |
| r/veterinaryschool | 24,441 | 2013-03 | This is a subreddit for veterinary students and veterinarians who wish to advise them. |
| r/veterinarians | 12,014 | 2010-08 | A place for Veterinarians, Vet students, and lovers of the trade to come together and share stories, |
| r/veterinarypathology | 7,865 | 2019-05 | Veterinary pathology made interesting! This is an interest group created so that people can share co |
| r/VeterinaryMedicine | 2,969 | 2017-05 | Veterinary Medicine |
| r/VETERetards | 1,475 | 2024-08 | 🐾🐶☺️ Subreddit for all aspiring vets and our Indian veterinary superheroes/women. Please don’t feel  |
| r/VeterinaryBurnout | 1,025 | 2021-12 | For the increasing rate of burnout and compassion fatigue occurring in the veterinary field, as well |
| r/VeterinaryCases | 703 | 2018-05 | A place for veterinary professionals to post interesting cases, how they were treated, and the outco |
| r/VeterinaryExperience | 458 | 2014-06 | A place where veterinary students can discuss practice choices for EMS/Externships. |
| r/VeterinaryReception | 268 | 2020-09 | A place for anything and everything related to Vet Reception. Advice, support, issues and venting, e |
| r/VeterinaryECC | 247 | 2024-06 | A subreddit devoted to the discussion of veterinary emergency &amp; critical care medicine.  Please  |
| r/VeterinaryChannel | 128 | 2020-01 | Veterinary Channel is dedicated to providing information about Veterinary Medicine and general pet h |
| r/VeterinaryPMs | 124 | 2022-04 | A community to talk about the life of a Veterinary Practice Manager, helpful tips and to dish out by |
| r/VeterinaryNegligence | 52 | 2023-10 | Veterinary negligence resulted in the premature death of my dog. Have you experienced veterinary neg |
| r/VeterinaryFranchisee | 30 | 2021-11 | Veterinary Pharma Franchise 9896158555 Start your own PCD pharma franchise at Zee Laboratories Ltd a |

### 주제어: `dentistry` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=dentistry&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/SGExams | 312,037 | 2017-10 | Wᴇʟᴄᴏᴍᴇ ᴛᴏ ʀ/SGExᴀᴍs – the largest community on reddit discussing education and student life in Sing |
| r/6thForm | 180,735 | 2013-08 | A place for sixth formers to speak to others about work, A-levels, results, problems in education an |
| r/Dentistry | 165,093 | 2010-04 | Discussions and links of interest for dental professionals on all things dentistry.   Questions and  |
| r/BicyclingCirclejerk | 140,232 | 2011-05 | A safe space for wattage bazookas to not feel judged when they want to boast about their insane FTP, |
| r/askdentists | 121,022 | 2015-05 | Do you have any dental questions to ask or stories to share? Ask a dental professional! |
| r/DentalSchool | 55,833 | 2011-05 | A reddit community for dental students (students studying to become dentists BDS, DDS, DMD, etc) and |
| r/predental | 41,996 | 2012-06 | The predental subreddit aids those who are looking into the field of dentistry. We give advice on ho |
| r/GAMSAT | 33,765 | 2012-12 | A sub focused on everything GAMSAT, postgraduate medicine &amp; dentistry admissions &amp; general s |
| r/UCAT | 27,800 | 2018-09 | The UCAT is a 2-hour long computer based test. The test is similar to the UMAT but with new question |
| r/Dentists | 26,885 | 2011-09 | This is a place for dental professionals to ask questions to each other. Dentists, hygienists, oral  |
| r/DentalAssistant | 17,245 | 2017-04 | WE ARE NOT A MEDICAL ADVICE SUBREDDIT. Medical advice questions will be deleted and users permanentl |
| r/dentistryph | 6,854 | 2022-02 | Community for Dental Professionals and Students in the Philippines |
| r/dentalschoolindia | 4,022 | 2023-07 | This community is focused on dentistry in india. Let's discuss about future scopes, study doubts, ra |
| r/TurkishDentistry | 2,467 | 2025-05 | Türk diş hekimlerini ve diş hekimliği öğrencilerini tek çatı altında topluyoruz! Türkiye'deki ilk ve |
| r/DentistryIndia | 2,266 | 2024-05 | Welcome to r/DentistryIndia, the premier online community for all things related to dentistry in Ind |
| r/DentistryEdu | 1,038 | 2021-03 | Dental education for free / dentists / dental students / specialists / hygiene / assistants |
| r/PediatricDentistry | 690 | 2022-04 |  |
| r/StudentsOfDentistry | 623 | 2020-05 | A place for dental students to discuss dentistry &amp; dental-related opportunities. |
| r/CanadianDentistry | 330 | 2019-11 | All things pertaining to the practice of dentistry and dental schooling in Canada  Discord: https:// |
| r/DentistryPakistan | 294 | 2023-01 | Welcome to our Community! We’re here to discuss our passion for all the things related to dentistry  |
| r/dentistryUS | 288 | 2026-01 | community of dentists practicing in the USA |
| r/3d_dentistry | 79 | 2024-02 | A place to discuss anything related to dental 3d scanning, designing, printing, materials. |
| r/DentistryUK | 70 | 2024-04 |  |
| r/BrundellDentistry | 47 | 2013-12 | Brundell Dentistry |
| r/oralprofessionals | 미측정 | 2015-03 | A place for dental clinicians to discuss anything related to dentistry with other professionals. |

### 주제어: `physical therapy` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=physical%20therapy&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/aww | 37,842,088 | 2008-01 | Things that make you go AWW! -- like puppies, bunnies, babies, and so on...  Feel free to post origi |
| r/ChronicPain | 168,420 | 2009-12 | For the broken, malfunctioning, pained people of the world and their friends/family. Got pain? This  |
| r/TalkTherapy | 140,487 | 2015-08 | Have a question about something that happened in therapy? Want to know how your experience compares  |
| r/ehlersdanlos | 118,765 | 2011-08 | This is a support sub for those with Ehlers-Danlos syndrome (all types) and HSD—diagnosed or waiting |
| r/Fibromyalgia | 118,315 | 2009-04 | An optimistic but realistic support group. |
| r/physicaltherapy | 99,174 | 2012-02 | If you are not a licensed PT, PTA, student counterpart or other healthcare professional please do no |
| r/askatherapist | 81,127 | 2015-12 | A supportive community to ask questions and engage in discussion about mental health-related matters |
| r/TMJ | 77,683 | 2011-10 | A place for TMJD sufferers to share their fears, worries, stories and successes.   We are not Drs. W |
| r/Sciatica | 62,977 | 2012-10 | The sciatica subreddit is the internet's largest community to find support, share stories (successfu |
| r/OccupationalTherapy | 57,712 | 2010-12 | This is a subreddit to celebrate all things Occupational Therapy. Whether you are an OT, know an OT, |
| r/PelvicFloor | 56,900 | 2014-03 | This is a subreddit to raise awareness and offer support for people with PFD.   Pelvic floor dysfunc |
| r/vaginismus | 53,410 | 2013-01 | This subreddit is for those who suffer or have suffered from vaginismus.  We are a community offerin |
| r/ACL | 51,080 | 2008-11 | Anterior Cruciate Ligament injuries: Stories, Tips, and Advice for recovery |
| r/scoliosis | 41,848 | 2011-09 | Please read our Scoliosis FAQ/Guide to answer (most) of your Scoliosis-related questions.  This is a |
| r/WellnessPT | 10,240 | 2019-09 | A place that Encourages for health , wellness , fitness , Pilates , yoga and physical therapy . Mod  |
| r/rehabtherapy | 6,972 | 2011-01 | Dedicated to those who practice or are interested in helping others regain or maintain functional an |
| r/physicaltherapyschool | 3,560 | 2013-11 | A place for students in DPT programs and those looking to gain admittance |
| r/Physical_Therapy | 1,917 | 2010-04 | Welcome Rehab Folx! Unfortunately, reddit rules won't allow changing the name of this sub from "phys |
| r/physicaltherapyPROs | 780 | 2022-03 | Professional and respectable discussion about all things related to physical therapy and rehabilitat |
| r/physicaltherapyowners | 617 | 2021-08 | A place to discuss anything and everything related to owning a PT clinic. |
| r/PosturalRestoration | 579 | 2019-04 | A subreddit to ask questions about and share your experiences with PRI Therapy. |
| r/TravelPhysicalTherapy | 474 | 2021-12 | The go-to community for travel physical therapists, OTs, SLPs, and therapy assistants. Whether you'r |
| r/physicaltherapylove | 444 | 2024-02 |  |
| r/PhysicalTherapyPh | 247 | 2023-11 | A subreddit wherein Filipino Physical Therapy students, graduates, and professionals may share their |
| r/PTPain | 78 | 2015-06 | A subreddit to share information on the web regarding the nature of pain and the ways physical thera |

### 주제어: `personal training` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=personal%20training&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Fitness | 12,557,102 | 2008-05 | A place for the pursuit of physical fitness goals.  Please see the r/Fitness Wiki and FAQ at https:/ |
| r/soccer | 8,761,746 | 2008-05 | The football subreddit. For news, results, and discussion about the beautiful game. |
| r/legaladvice | 3,523,854 | 2009-10 | A place to ask simple legal questions. |
| r/xxfitness | 3,089,734 | 2010-07 | We're a community targeted at female and gender non binary/gender non conforming redditors to discus |
| r/SluttyConfessions | 2,866,229 | 2014-09 | This subreddit is dedicated to allowing people to confess to any slutty, whoreish, naughty, or even  |
| r/progresspics | 2,446,768 | 2011-06 | post those awesome before/after pictures of yours! |
| r/gonewildaudio | 2,226,547 | 2012-05 | Gonewildaudio is a place to submit naughty recordings of yourself alone or with your consenting part |
| r/rape_hentai | 1,222,970 | 2020-01 | 2D/Drawn porn that depicts dubcon and noncon. We do not condone actual rape. |
| r/HentaiAndRoleplayy | 958,694 | 2021-02 | HentaiAndRoleplayy is a roleplaying subreddit for people 18+ who seek smut paired with hentai relate |
| r/IWantToBeHerHentai2 | 861,734 | 2021-05 | A place for users who enjoy all kinds of hentai or ecchi content that makes them go "I want to be he |
| r/puppy101 | 464,918 | 2010-07 | A Force and Fear Free training community providing support and advice for puppy owners. |
| r/climbharder | 187,528 | 2010-10 | Reddit's rock climbing training community. Dedicated to increasing all our knowledge about how to be |
| r/Neuropsychology | 170,301 | 2010-02 | Neuropsychology is both an experimental and clinical branch of psychology that aims to understand ho |
| r/Ultramarathon | 168,682 | 2010-04 | Reddit hub for trailrunning, ultrarunning and ultramarathons. |
| r/physicaltherapy | 99,174 | 2012-02 | If you are not a licensed PT, PTA, student counterpart or other healthcare professional please do no |
| r/rescuedogs | 94,504 | 2010-07 | /r/rescuedogs is dedicated to educating, advocating, and assisting in all things regarding rescued d |
| r/personaltraining | 93,281 | 2012-05 | For personal trainers of all experience levels to discuss the field amongst one another. |
| r/fitnesscirclejerk | 43,741 | 2010-07 | sub is closed for repairs. |
| r/goodlifefitness | 5,836 | 2020-11 | The largest health club company in Canada. |
| r/LAFitness | 4,757 | 2013-03 | American health club chain founded in 1984. |
| r/EOSFitness | 2,372 | 2023-07 | This community is for all current and former members of EOS Fitness to engage with other members of  |
| r/personaltrainingcoach | 1,752 | 2017-09 | One of the best apps for training. This subreddit is to discuss and share different routines. |
| r/personaltrainingtips | 302 | 2023-07 | Welcome to the ultimate destination for personal training tips and insights! Our channel is dedicate |
| r/MonarchFit | 40 | 2014-01 | In Health, Tanna Griffiths ﻿Founder of Monarch, Personal Trainer, Herbalist, Sports Nutritionist |
| r/personaltrainingAUS | 20 | 2023-10 | Welcome to r/PersonalTrainingAUS, the ultimate online destination for individuals seeking, providing |

### 주제어: `yoga teacher` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=yoga%20teacher&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/yoga | 3,357,315 | 2008-04 | Reddit's best place for all things yoga. |
| r/PetiteGoneWild | 3,314,245 | 2014-01 | This sub is for **verified** women to show their petite/small features. We don’t allow spammers to p |
| r/OnlyFans101 | 3,014,513 | 2019-06 | This subreddit is for All OnlyFans models: Girls, Guys, Somewhere inbetween, to post. Come see some  |
| r/SluttyConfessions | 2,866,229 | 2014-09 | This subreddit is dedicated to allowing people to confess to any slutty, whoreish, naughty, or even  |
| r/gonewildaudio | 2,226,547 | 2012-05 | Gonewildaudio is a place to submit naughty recordings of yourself alone or with your consenting part |
| r/traps | 2,087,657 | 2010-02 | r/traps is for posting content of cute and sexy traps! 18+content only! |
| r/Catswithjobs | 1,535,066 | 2017-07 | Kitties working hard and hardly working |
| r/obsf | 1,519,595 | 2015-09 | Welcome to r/OBSF. Older, But Still Fuckable. Emphasis on old-*ER*, not just 'old'.   We are a welco |
| r/girlsinyogapants | 1,301,261 | 2011-02 | Girls In Yoga Pants |
| r/lesbianOral | 891,480 | 2016-12 | Ladies performing oral on other ladies! |
| r/YogaPants | 877,493 | 2010-09 | Yoga Pants!!!!  A place to post the greatest invention since the purse strap to go right between wom |
| r/teachersgonewild | 625,228 | 2013-05 | Teachersgonewild is a place for educators to show off their wild side! All content must be OC and we |
| r/VerifiedFeet | 528,536 | 2017-10 | High-Quality Verified Foot Models. Indulge Your Foot Fetish with Authentic Feet Pics, Feet Videos, a |
| r/NakedYoga | 516,307 | 2012-04 | A place to share your nude yoga |
| r/yoga_shorts | 214,873 | 2022-06 | A sub for pictures/videos of women wearing yoga shorts. |
| r/lululemonleggingz | 122,830 | 2022-01 | Welcome to r/lululemonleggingz  This is a sub dedicated to those sharing the love of lululemon leggi |
| r/ashtanga | 78,917 | 2013-02 | This is a place dedicated to the exchange of knowledge, support, and experience of all things ashtan |
| r/HilariaBaldwin | 59,581 | 2020-11 | Discussion of all things Hilaria Baldwin, Alec Baldwin's wife. Also known as Hillary Hayward-Thomas. |
| r/YogaTeachers | 35,676 | 2012-03 | a place for yoga teachers to have safe discussion, resources, and community support to advance their |
| r/Sadhguru | 19,744 | 2015-05 | This is an official, volunteer-run subreddit dedicated to Sadhguru – a yogi, mystic and visionary. A |
| r/kriyayoga | 11,591 | 2017-07 | This is a place for kriyabans from the many lineages that branched from Sri Yogiraj Lahiri Mahasaya. |
| r/TatianaPanakal | 3,421 | 2020-05 |  |
| r/YogaTeacherTraining | 194 | 2017-09 | Yoga teacher training is a formal education about the art and science of balancing posture, relaxati |
| r/onlineyoga | 134 | 2010-07 |  |
| r/YogaTT | 20 | 2026-06 | Discussions and reviews on yoga teacher trainings: 200h, 300h, and beyond. |

### 주제어: `music production` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=music%20production&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Music | 38,492,473 | 2008-01 | Reddit’s #1 Music Community |
| r/buildapc | 8,505,788 | 2010-04 | Planning on building a computer but need some advice? This is the place to ask!    /r/buildapc is a  |
| r/battlestations | 5,244,894 | 2009-11 | Battlestations are considered complete computer setups including an external monitor, mouse, keyboar |
| r/WeAreTheMusicMakers | 3,836,507 | 2008-09 | WATMM is a place for music makers to discuss the active process of making music. |
| r/edmproduction | 810,526 | 2011-01 | The go-to subreddit for electronic music producers |
| r/musictheory | 710,334 | 2009-01 | /r/musictheory is a community for the discussion of music theory and related topics. Since they are  |
| r/audioengineering | 648,280 | 2008-07 | Products, practices, and stories about the profession or hobby of recording, editing, and producing  |
| r/musicproduction | 602,971 | 2010-01 | A community for hobbyists, professional musicians, and enthusiasts to discuss music production-relat |
| r/FL_Studio | 558,750 | 2010-02 | The unofficial subreddit of all things FL Studio.   Community Discord Chatrooms    Meet other FL Stu |
| r/ableton | 498,422 | 2009-12 | The unofficial subreddit of all things Ableton: Live, Push, Max, Note, and Move. |
| r/MusicBattlestations | 336,788 | 2012-02 | If you make music, show us how and where you do it! Be it a bedroom studio, professional studio, or  |
| r/buildapcforme | 285,805 | 2012-02 | A subreddit dedicated to helping those looking to assemble their own PC without having to spend week |
| r/SuggestALaptop | 191,097 | 2010-09 | A place for prospective laptop buyers to get suggestions from people who know the intimate details o |
| r/AudioProductionDeals | 71,628 | 2016-03 | One stop shop for sales on audio production software, hardware or services for recording and produci |
| r/MusicProductionTuts | 20,581 | 2013-05 | 🎶 Share your music production techniques and tutorials with the community in TUTS!    💰 Hunting for  |
| r/MusicProductionDeals | 16,448 | 2018-08 | Find the latest deals and freebies for all Music Production software! |
| r/ProMusicProduction | 8,773 | 2021-01 | Music producers of all genres welcome! We're here to talk about all things recording and producing a |
| r/HouseMusicProduction | 4,378 | 2015-05 | This is a community to share thoughts, ideas, and tools for House music production. Post your tracks |
| r/MusicProductionMemes | 3,754 | 2019-03 | MusicProductionMemes |
| r/ProductionMusic | 3,191 | 2018-01 | A community for sharing, discussing, helping, giving feedback on, collaborating anything related to  |
| r/MusicProductionCodex | 2,055 | 2013-08 | A repository of the best **Music Production** posts on Reddit. The official subreddit for the **[Mus |
| r/RaveMusicProduction | 1,969 | 2017-02 | Link repository for anyone interested in history and production in Underground Dance Music scene of  |
| r/musicProductionPals | 246 | 2014-08 | This is a group for people who received the Coursera Course of Introduction to Music Production with |
| r/MusicProductionNerds | 208 | 2021-03 | Are you a music production nerd? This community is for sharing music production tips, tutorials, sam |
| r/MusicProductionVideos | 미측정 | 2018-12 | Share and discuss videos about music production here! Did a certain interview give you new ideas for |

### 주제어: `3d printing` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=3d%20printing&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Showerthoughts | 34,173,726 | 2011-10 | A subreddit for sharing those miniature epiphanies that make the mundane more amazing. |
| r/Futurology | 21,688,722 | 2011-12 | A subreddit devoted to the field of Future(s) Studies and evidence-based speculation about the devel |
| r/technology | 20,442,864 | 2008-01 | Subreddit dedicated to the news and discussions about the creation and use of technology and its sur |
| r/DnD | 4,281,744 | 2009-10 | A subreddit dedicated to the various iterations of Dungeons &amp; Dragons, from its First Edition ro |
| r/3Dprinting | 3,400,174 | 2010-03 | /r/3DPrinting is a place where makers of all skill levels and walks of life can learn about and disc |
| r/3Dmodeling | 1,482,739 | 2011-01 | A place where you can show off your 3D models, artworks, and designs. |
| r/blender | 1,432,075 | 2008-06 | A home for the Blender community on Reddit.  Blender is a community-driven, free, and open-source so |
| r/functionalprint | 617,754 | 2014-02 | A community dedicated to share and discuss 3D prints that have a specific, practical function or use |
| r/BambuLab | 444,378 | 2022-04 | Welcome to Bambu Lab!  Here we discuss everything related to Bambu Lab 3D printers. |
| r/ender3 | 254,238 | 2018-04 | Welcome to the Ender 3 community, a specialized subreddit for all users of the Ender 3 3D printer. H |
| r/PrintedMinis | 158,331 | 2016-12 | This subreddit is dedicated to 3D Printing Miniatures for Tabletop Games. Got a print you want to sh |
| r/resinprinting | 129,870 | 2013-10 | Subreddit dedicated to creating a community around users of SLA and other resin-based 3D printing sy |
| r/prusa3d | 108,778 | 2016-10 | All things related to Prusa 3D, including Printers, Prusament, and Prusa Slicer. Show off your print |
| r/3dprinter | 76,588 | 2012-10 | Anything about 3d printing and 3d printers |
| r/3dprintinggonewild | 25,128 | 2016-01 | This is a sub for 3D printed models that are NSFW! So if this isn't your thing, please head over to  |
| r/3D2A | 23,195 | 2020-10 | 3D Printing American Freedom |
| r/3dPrintedWarhammer | 22,515 | 2021-02 | A better Warhammer and Wargaming 3d printing Subreddit. |
| r/The3DPrintingBootcamp | 19,205 | 2021-12 | Training to help you grow in Additive Manufacturing. https://3dprintingcourse.xyz/en/3d-printing-hom |
| r/3dprint | 19,045 | 2011-12 |  |
| r/3D_Printing | 15,286 | 2019-07 | A place to discuss all things 3D Printing related! This sub is community driven and aims to be a pla |
| r/3dprintIndia | 7,835 | 2023-09 | Welcome! This is r/3dprintIndia, the central hub for all 3D printing enthusiasts in India. We discus |
| r/Uncensored3DPrinting | 1,716 | 2020-11 | 3D prints Not Safe For Work |
| r/3dPrintingStoners | 1,601 | 2022-01 | A place for stoners who love to 3D print to share and collaborate ideas and models with one another. |
| r/3dPrintingCanada | 755 | 2016-06 | For all things Canadian in the 3D printing world, a place for discussion and sharing. |
| r/3dPrintingPens | 545 | 2016-06 | Want to talk about anything 3D Printing Pen related? Post it here! If you have any questions about 3 |

### 주제어: `woodworking` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=woodworking&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/DIY | 27,477,203 | 2008-01 | DIY |
| r/woodworking | 6,175,162 | 2008-08 | Woodworking is your worldwide home for discussion of all things woodworking, carpentry, fine furnitu |
| r/somethingimade | 3,106,887 | 2009-08 | Welcome to r/SomethingIMade – a community dedicated to showcasing &amp; celebrating your handmade pr |
| r/BeginnerWoodWorking | 765,586 | 2016-04 | Welcome to r/BeginnerWoodWorking the community designed for those who are Amateur Woodworkers. Come  |
| r/Carpentry | 607,183 | 2009-07 | This is a subreddit for the hardworking carpenters and related tradies out there. Homeowners are wel |
| r/Woodcarving | 325,381 | 2011-10 | For all things woodcarving. From whittling to sculptures, chip carvings to reliefs. Knives, chisels  |
| r/Workbenches | 247,727 | 2013-06 | Workbenches! |
| r/handtools | 192,209 | 2014-11 | A community for people interested in tools powered by naught but elbow grease. |
| r/turning | 153,819 | 2012-06 | The Reddit corner for all things woodturning. If you have questions, projects, updates, gripes, or a |
| r/Woodworkingplans | 107,118 | 2012-10 | Sharing woodworking plans. |
| r/wood | 56,962 | 2008-11 | A woodworker's reddit. Beginners welcome and encouraged! |
| r/Woodworking_DIY | 40,194 | 2021-12 | This community we share loads of completed woodworking projects and amazing woodwork, For inspiring  |
| r/shittywoodworking | 35,146 | 2013-10 | A place to share un-craftsman like creations |
| r/Woodworkingvideos | 28,201 | 2014-01 | A subreddit to post videos related to woodworking. Tutorials, demonstrations, project builds etc... |
| r/woodworkingtools | 27,792 | 2015-01 | This is a Subreddit dedicated to all your woodworking tool needs. Including advice, reviews, tips &a |
| r/JapaneseWoodworking | 23,922 | 2020-02 | Tools of the trade ~ Traditional and modern examples of woodworking from Japan ~ Items made using Ja |
| r/woodworkingporn | 22,891 | 2014-06 | pictures of woodworking projects that inspire awe and jealousy. |
| r/creative_woodworking | 5,338 | 2015-06 | All things creative woodworking! |
| r/NaturalWoodworking | 2,170 | 2026-03 | A space to discover and exchange natural woodworking methods and materials in a holistic way. Can we |
| r/WoodworkingBeginners | 846 | 2020-04 | Woodworking Beginners is dedicated to helping everyone interested in Woodworking more specially for  |
| r/SmallWoodworkingShops | 366 | 2023-06 | A forum to exchange of ideas and projects relating to designing, building and working in a small woo |
| r/WoodworkingGuild | 259 | 2024-11 | WoodworkingGuild – A community for woodworkers of all levels to share projects, tips, and advice. Jo |
| r/WoodworkingForAll | 257 | 2020-01 | In response to other woodworking Reddit communities who subject it’s members to unwarranted overregu |
| r/woodworking_showcase | 247 | 2023-06 | This is a place to share your woodworking projects. Anything from a first-time project to master cra |
| r/FineWoodworking | 153 | 2024-05 | A place to showcase pieces of fine art utilizing wood as the primary medium. While there is obvious  |

### 주제어: `homelab` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=homelab&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/battlestations | 5,244,894 | 2009-11 | Battlestations are considered complete computer setups including an external monitor, mouse, keyboar |
| r/homelab | 1,060,149 | 2012-06 | Welcome to your friendly /r/homelab, where techies and sysadmin from everywhere are welcome to share |
| r/DataHoarder | 985,196 | 2013-05 | This is a sub that aims at bringing data hoarders together to share their passion with like minded p |
| r/selfhosted | 809,766 | 2014-07 | A place to share, discuss, discover, assist with, gain assistance for, and critique self-hosted alte |
| r/HomeNetworking | 574,141 | 2010-09 | HomeNetworking is a place where anyone can ask for help with their home or small office computer net |
| r/ITCareerQuestions | 564,051 | 2014-02 | This subreddit is designed to help anyone in or interested in the IT field to ask career-related que |
| r/Ubiquiti | 320,439 | 2012-06 | This is a place to discuss all things Ubiquiti, especially UniFi. |
| r/HomeServer | 295,469 | 2011-10 | /r/HomeServer: for all your home, small, and medium business server, software, and related discussio |
| r/Proxmox | 209,036 | 2013-01 | Welcome to r/Proxmox , the main subreddit regarding the Proxmox hypervisor! |
| r/kubernetes | 208,071 | 2014-09 | Kubernetes discussions, news, support, and link sharing. |
| r/vmware | 171,712 | 2008-10 | Read the rules before posting!  A community dedicated to discussion of VMware products and services. |
| r/homelabsales | 163,201 | 2015-08 | The one and only homelabsales |
| r/minilab | 113,284 | 2017-11 | "Honey, I shrunk the homelab".  A place to ask, teach and share the joys of what can be done with mo |
| r/HomeLabPorn | 63,429 | 2017-04 | Post pictures of your home network setup! |
| r/HomeDataCenter | 56,845 | 2016-11 | What happens when you step up from a home lab? You get a home datacenter! For those of us who host t |
| r/homelabindia | 12,384 | 2021-07 | The place to meet indian Home Lab enthusiasts |
| r/homelabindiasales | 4,721 | 2022-10 |  |
| r/homelabturkiye | 3,536 | 2026-02 | Türkiye'de homelab, ev sunucusu, ağ ekipmanları, self-host gibi alanlarla ilgilenenler için bir topl |
| r/homelabs | 3,289 | 2016-10 | You're probably looking for /r/homelab |
| r/Saudi_Homelab | 2,326 | 2026-02 | ليه تدفع لغيرك وأنت تقدر تسويها بنفسك؟ 💻  مجتمعنا يجمع كل المهتمين بالاستضافة الذاتية وبناء السيرفرا |
| r/HomelabOS | 2,051 | 2018-06 | This subreddit is not monitored. For support, visit our chat at https://homelabos.zulipchat.com/ |
| r/HomelabIND | 282 | 2025-11 | Indian community focused on everything around running a homelab in India: Servers, NAS, UPS, Racks a |
| r/homelabSrbija | 69 | 2025-11 | Diskusija i zanimljivosti vezano za homelab, mrežu i servere |
| r/homelab_brasil | 41 | 2025-05 | Bem-vindo homelab-Brasil, onde entusiastas de tecnologia e do homelab, todos são bem-vindos para com |
| r/homelabIN | 미측정 | 2025-10 | This is the place for Indian enthusiasts to discuss all things homelab! Whether you're running a ser |

### 주제어: `data engineering` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=data%20engineering&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/datascience | 2,760,121 | 2011-08 | A space for data science professionals to engage in discussions and debates on the subject of data s |
| r/AskEngineers | 2,738,227 | 2011-03 | Engineers apply the knowledge of math &amp; science to design and manufacture maintainable systems u |
| r/cscareerquestions | 2,372,936 | 2011-03 | CSCareerQuestions is a community for those who are in the process of entering or are already part of |
| r/developersIndia | 1,576,119 | 2020-01 | A wholesome community made by &amp; for software &amp; tech folks in India. Have a doubt? Ask it out |
| r/EngineeringStudents | 1,010,379 | 2011-05 | This is a place for engineering students of any discipline to discuss study methods, get homework he |
| r/dataengineering | 469,665 | 2015-02 | News &amp; discussion on Data Engineering topics, including but not limited to: data pipelines, data |
| r/analytics | 276,526 | 2010-02 | Dedicated to web analytics, data and business analytics. We're here to discuss analysis of data, lea |
| r/civilengineering | 225,619 | 2008-11 | A community dedicated to Civil Engineers and those aspiring to be. Please read the rules before part |
| r/ReverseEngineering | 177,028 | 2008-09 | A moderated community dedicated to all things reverse engineering. |
| r/cscareerquestionsEU | 174,064 | 2017-02 | Computer science &amp; software career questions within European region |
| r/EngineeringResumes | 162,466 | 2015-03 | A place to review and discuss engineering resumes. Please read the wiki before posting! |
| r/IndianWorkplace | 131,975 | 2023-10 | Boss makes a dollar I make a dime that’s why I scroll Reddit on company time |
| r/ComputerEngineering | 69,766 | 2013-04 | Welcome to r/ComputerEngineering - A community for discussing computer engineering and its related a |
| r/DataScienceJobs | 59,404 | 2013-05 | A place for people to post data science/machine learning jobs as well as those searching for jobs to |
| r/datacenter | 41,850 | 2010-03 | Rack and stack! News, comments, tools, and questions about servers, network hardware, DC infrastruct |
| r/dataengineeringjobs | 38,998 | 2020-08 | A community for data engineering jobs and career questions. |
| r/databricks | 31,801 | 2021-11 | A place to discuss all things related to Databricks |
| r/dataengineersindia | 20,552 | 2023-06 | A dedicated space for data engineering professionals in India to connect, share knowledge, and tackl |
| r/DadosBrasil | 9,369 | 2023-03 | Discussões sobre todas as áreas de dados no Brasil, incluindo (mas não se limitando a): Engenharia e |
| r/DataEngineeringPH | 5,697 | 2024-01 | Data Engineering Pilipinas is a community for data engineers, data analysts, data scientists, develo |
| r/learndataengineering | 919 | 2020-12 | Topics and Posts About Learning Data Engineering |
| r/data_engineering_tuts | 208 | 2024-04 | For aspiring and experienced data engineers to be kind and share knowledge, resources and more. |
| r/DataEngineeringForAI | 112 | 2025-03 | Data Engineering For AI  covering Apache NiFi, Apache Iceberg, Apache Polaris, S3, Open Lakehouses,  |
| r/DECareerQuestions | 110 | 2024-07 | Looking for a career in Data Engineering? Ask away! |
| r/dataengineeringvault | 94 | 2026-06 | Daily dose of data engineering updates, genuine news from the open-source data engineering ecosystem |

### 주제어: `devops` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=devops&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/ProgrammerHumor | 4,741,568 | 2012-01 | For anything funny related to programming and software development. |
| r/cscareerquestions | 2,372,936 | 2011-03 | CSCareerQuestions is a community for those who are in the process of entering or are already part of |
| r/developersIndia | 1,576,119 | 2020-01 | A wholesome community made by &amp; for software &amp; tech folks in India. Have a doubt? Ask it out |
| r/sysadmin | 1,305,572 | 2008-10 | A reddit dedicated to the profession of Computer System Administration. |
| r/ITCareerQuestions | 564,051 | 2014-02 | This subreddit is designed to help anyone in or interested in the IT field to ask career-related que |
| r/devops | 504,443 | 2010-08 |  |
| r/ExperiencedDevs | 407,422 | 2018-01 | For experienced developers. This community should be specialized subreddit facilitating discussion a |
| r/aws | 390,404 | 2008-01 | News, articles and tools covering Amazon Web Services (AWS), including S3, EC2, SQS, RDS, DynamoDB,  |
| r/linuxadmin | 254,000 | 2009-10 | users voted |
| r/AZURE | 211,883 | 2010-03 | Join us in discord here: https://aka.ms/azurediscord. |
| r/AWSCertifications | 168,459 | 2016-12 | This subreddit focuses solely on AWS Certifications. Bring in your discussions, questions , opinions |
| r/sre | 55,303 | 2013-11 | everything site reliability engineering |
| r/devopsjobs | 40,046 | 2014-12 |  |
| r/azuredevops | 31,259 | 2018-09 | Information and discussion about the product [Azure DevOps](https://dev.azure.com), Microsoft's suit |
| r/sysadminjobs | 29,430 | 2011-01 |  |
| r/devopsGuru | 10,215 | 2014-09 |  |
| r/DevOpsLinks | 6,342 | 2016-06 | Everything related to DevOps, Platform Engineering, CI/CD, SRE and similar topics |
| r/devopsish | 3,696 | 2019-06 | A subreddit run by Chris Short, author of the once popular DevOps'ish weekly newsletter, open source |
| r/devopscomic | 1,960 | 2017-03 | This is a place where DevOps people find peace, serendipity and joy. |
| r/CloudnDevops | 1,142 | 2021-04 | everything related cloud computing and Devops |
| r/DevopsJobsUS | 758 | 2024-05 | Sharing the best DevOps Jobs (Remote &amp; Hybrid) - Join us and start changing your career |
| r/devopsprojectshq | 679 | 2025-06 | Here on devopsprojectshq.com you can find all the latest devops, sre, cloud engineering and platform |
| r/devopsindia | 237 | 2024-01 | DevOps/SRE/Platform/Cloud Engineering community of India. |
| r/devops_jobs | 138 | 2026-04 | A focused community for sharing and discovering DevOps, SRE, Cloud, and Infrastructure job opportuni |
| r/devops_cloud_news | 30 | 2025-12 | Latest DevOps cloud news. |

### 주제어: `game development` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=game%20development&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/gaming | 47,208,725 | 2007-09 | The Number One Gaming forum on the Internet. |
| r/pcgaming | 3,992,313 | 2008-03 | PC Gaming: Reddit's top community for PC news and discussion. |
| r/Games | 3,559,837 | 2008-05 | The goal of /r/Games is to provide a place for informative and interesting gaming content and discus |
| r/gamedev | 2,045,367 | 2008-05 | The subreddit covers various game development aspects, including programming, design, writing, art,  |
| r/lewdgames | 612,850 | 2017-02 | Welcome to /r/LewdGames!   This community is dedicated to everything NSFW (not safe for work) gaming |
| r/Stellaris | 519,831 | 2015-07 | A place to share content, ask questions and/or talk about the 4X grand strategy game Stellaris by Pa |
| r/IndieGaming | 507,434 | 2009-06 | A place for indie games |
| r/Unity3D | 471,700 | 2009-04 | A subreddit for News, Help, Resources, and Conversation regarding Unity, the game engine.   Do NOT u |
| r/GameDevelopment | 429,434 | 2009-02 | /r/gamedevelopment is a community for serious discussion about anything related to game development. |
| r/IndieDev | 424,326 | 2011-10 | This is the place for indie devs and gamers to share anything, be it game development, their favorit |
| r/godot | 359,228 | 2014-01 | The official subreddit for the Godot Engine.   Meet your fellow game developers as well as engine co |
| r/indiegames | 322,982 | 2009-01 | Anything related to indie games |
| r/gamedesign | 298,174 | 2008-06 | For topics related to the design of games for interactive entertainment systems - video games, board |
| r/robloxgamedev | 143,809 | 2014-07 | /r/robloxgamedev |
| r/SoloDevelopment | 135,112 | 2020-12 | A community for solo developers to share, learn, and support each other. Solo devs manage their enti |
| r/gamedevscreens | 95,539 | 2014-04 | A branch off of /r/gamedev for game developers to post screenshots of work-in-progress, concept art, |
| r/VoxelGameDev | 22,892 | 2012-03 | A game development subreddit for discussing the creation of voxel games, and voxel engines. To reach |
| r/nsfwdev | 19,815 | 2017-06 | A community for NSFW game developers, programmers, writers, artists, and all manner of enthusiasts t |
| r/IndieGameDevelopment | 1,695 | 2012-07 | This is for anything that has to do with indie game development! Developing a game? Play many Indie  |
| r/VideoGameDevelopment | 952 | 2009-05 |  |
| r/GameDevelopmentClub | 380 | 2015-01 | We are a group of students at Kansas State University with a drive to make awesome games. We are usi |
| r/VoxelGameDevelopment | 142 | 2019-12 | This used to be a snapshot of r/voxelgamedev but is no longer needed. |
| r/UnityGameDevelopment | 33 | 2023-12 | This Is The Place To Discuss About Game Development In Unity 3d And 2d.Post Unity Memes, Artwork, Ga |
| r/HorrorGameDevelopment | 29 | 2025-04 | Do you make/want to make horror games? Well, I make horror games and didn’t see any communities for  |
| r/GreekGameDevelopment | 13 | 2025-11 | Community related to Greek Game Development Industry, Hobbyists, and folks who love to create digita |

### 주제어: `ux design` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=ux%20design&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/CrappyDesign | 6,186,026 | 2011-01 | MAY THE COMIC SANS AND LENS FLARES FLOW UNFILTERED |
| r/Design | 4,453,593 | 2008-01 | Design |
| r/webdev | 3,289,216 | 2009-01 | A community dedicated to all things web development: both front-end and back-end. For more design-re |
| r/graphic_design | 2,914,325 | 2008-09 | A collaborative learning community for graphic designers at any stage, focused on education, mentors |
| r/web_design | 973,684 | 2008-01 | Web Design |
| r/forhire | 657,441 | 2009-05 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/UXDesign | 244,792 | 2012-05 | r/UXDesign is for people working in UX to discuss research and design problems, career advancement,  |
| r/UI_Design | 236,592 | 2012-12 | User Interface Design (UI Design) focuses on creating clear, accessible, visually consistent digital |
| r/DesignJobs | 195,560 | 2011-09 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/IndustrialDesign | 168,313 | 2008-06 | A community for Industrial Design students and professionals. Discussing projects, school advice, sk |
| r/userexperience | 147,373 | 2008-06 | A community where professionals, enthusiasts, and individuals interested in the field of user experi |
| r/design_critiques | 131,034 | 2010-04 | Help new and amateur designers improve their designs through reviews and critiques. If you are an ex |
| r/UXResearch | 67,460 | 2014-11 | A community for sharing and discussing UX research. The goal is to think about UX research broadly a |
| r/UX_Design | 42,957 | 2011-05 | Welcome to r/UX_Design. A gathering of UX designers and UX researchers talking about everything User |
| r/programmingHungary | 34,483 | 2020-10 | Minden, ami a programozással, UI/UX dizájnnal és a magyar IT-szektorral kapcsolatos! // All about pr |
| r/UserExperienceDesign | 30,392 | 2012-07 | Thoughts and resources about User Experience (UX), Information Architecture (IA) or Interaction Desi |
| r/UIUX | 27,206 | 2010-03 | A perfect place for you to engage in discussions, share insights, seek advice, and showcase your wor |
| r/uxwriting | 13,947 | 2018-09 | A place for current and aspiring UX writers to discuss the growing field and share tips with the com |
| r/uxcareerquestions | 13,865 | 2013-02 | For career questions about User Experience Design, User Research, Interaction Design, UX Engineering |
| r/UXandUI | 10,240 | 2012-09 | Focused on the intersection of anthropology, design and technology. This subreddit showcases the bes |
| r/UiUxDesign | 3,666 | 2014-05 |  |
| r/MobileUI | 3,184 | 2012-10 | Discuss and post your Ui/UX work, Find work, or Post some interesting content related to mobile desi |
| r/vr_ar_ux_design | 741 | 2015-04 | A subreddit for news and discussion of Virtual/Augmented Reality user experience design. |
| r/UXDesignRomania | 136 | 2023-04 | Comunitatea de UX, UI, Product, Research si general designers din Romania si din strainatate.   Aces |
| r/ux_product_design | 111 | 2025-06 | AI-forward insights for product teams.  Covering product design, UX/UI, management, and strategy—plu |

### 주제어: `copywriting` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=copywriting&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Entrepreneur | 5,245,666 | 2008-08 | Our community brings together individuals driven by a shared commitment to problem-solving, professi |
| r/writing | 3,412,056 | 2008-01 | Discussions about the writing craft. |
| r/digitalnomad | 2,412,484 | 2009-10 | Digital Nomads are individuals that leverage technology in order to work remotely and live an indepe |
| r/marketing | 1,957,551 | 2008-03 | For marketing communications + advertising industry professionals to discuss and ask questions relat |
| r/WorkOnline | 759,510 | 2013-07 | A place to talk about making an income online. This includes random jobs, online employers, sites th |
| r/EntrepreneurRideAlong | 715,982 | 2012-04 | Follow real founders in real time. No gurus, no hindsight. Just the raw, unfiltered journey of start |
| r/freelance | 688,898 | 2008-04 | Articles of interest for freelancers and people who want to become one. Violating the rules (https:/ |
| r/forhire | 657,441 | 2009-05 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/SEO | 500,367 | 2008-03 | The leading authority on all things SEO: AI SEO, GEO, LLM SEO, Technical SEO, Content SEO and SEO Ar |
| r/buhaydigital | 490,208 | 2021-02 | For Filipinos earning a living online. This includes digital careers, content creators, startups, on |
| r/DigitalMarketing | 442,385 | 2010-09 | A place for digital marketers to come together to have professional conversations on all things digi |
| r/copywriting | 259,543 | 2008-12 | A subreddit for learning, discussing, critiquing, and sharing resources about, advertising copy... B |
| r/advertising | 251,851 | 2008-04 | THIS IS NOT A PLACE TO ADVERTISE. YOU WILL BE BANNED.   r/Advertising: Is for ad creators, students, |
| r/freelanceWriters | 198,122 | 2011-01 | A place by and for freelance writers of all kinds to discuss and share every facet of freelance writ |
| r/HireaWriter | 127,997 | 2014-01 | Welcome to the writer's corner! Please make sure you read the rules before posting and commenting. |
| r/PersuasionExperts | 33,482 | 2019-05 | A subreddit dedicated to one of the most important skills in life |
| r/copywriters | 6,015 | 2012-05 | r/Copywiters is a hub for learning &amp; sharing everything about copywriting. |
| r/copywriting_critiques | 4,438 | 2015-02 | Get constructive feedback on you website, landing page, sales page, or ad. |
| r/Copywriting_journey | 1,251 | 2022-01 |  |
| r/CopywritingSchool | 689 | 2024-02 | You want to be a copywriter?  Here's your chance to learn from the best in the industry. We are in t |
| r/emailcopywriting | 614 | 2021-11 | Copywriting principles applied to emails. |
| r/copywritingsecrets | 290 | 2023-10 |  |
| r/webcopywriting | 45 | 2025-06 | Uno spazio dedicato alla scrittura online: tecniche di persuasive copywriting, blogging, SEO copywri |
| r/ClientlessCopywriting | 28 | 2024-12 | "The wealthiest, happiest copywriters are those who sell their own products." ~Gary Halbert.  A plac |
| r/Copywritings | 25 | 2023-05 |  |

### 주제어: `translation` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=translation&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/europe | 11,636,900 | 2008-01 | Europe: 50 (+6) countries, 230 languages, 746M people… 1 subreddit. |
| r/Hololive | 1,513,412 | 2019-12 | The official hololive production subreddit!  What is hololive production? We're a team of content cr |
| r/visualnovels | 624,597 | 2009-08 | A community for discussing visual novels and the visual novel medium. |
| r/UkrainianConflict | 486,304 | 2014-02 | News, analysis, discussion and investigative journalism documenting Russia's Invasion of Ukraine. |
| r/russian | 405,723 | 2008-08 | This is a subreddit for people looking to learn Russian and all things related to the Russian langua |
| r/exmormon | 346,716 | 2009-06 | A forum for ex-mormons and others who have been affected by Mormonism to get support and share news, |
| r/ChineseLanguage | 339,579 | 2009-05 | This is a community for people studying or teaching Chinese - or even if you're just interested in C |
| r/grandorder | 338,968 | 2015-07 | Welcome to /r/grandorder, the central hub for Fate/Grand Order and all things related to the Fate fr |
| r/translator | 303,701 | 2011-08 | r/translator is *the* community for Reddit translation requests.  Need something translated? Post he |
| r/Re_Zero | 265,206 | 2016-04 | Re:Zero kara Hajimeru Isekai Seikatsu, known in English as Re: Starting Life in a Different World fr |
| r/noveltranslations | 169,349 | 2015-08 | A community for people who cannot read but join together to read the same 5 translated webnovels ove |
| r/latin | 137,045 | 2008-08 | This is a community for discussions related to the Latin language. |
| r/conlangs | 124,866 | 2009-12 | This subreddit is focused on the discussion of conlangs, tools, and activities to aid you in the con |
| r/TranslationStudies | 59,487 | 2012-07 | A community for professional translators about translation. |
| r/watamote | 27,728 | 2013-04 | A community dedicated to the manga and anime series, Watashi ga Motenai no wa dō Kangaetemo Omaera g |
| r/translation | 11,924 | 2008-09 | Please check out /r/translator for requesting translations, or /r/TranslationStudies for discussion  |
| r/LoveandTranslationTV | 3,350 | 2024-01 | Embarking on an exciting adventure to find love, three American men and twelve international women a |
| r/machinetranslation | 3,206 | 2014-10 | News, projects and questions about machine translation research, engineering, product and industry.  |
| r/ChineseTranslation | 2,172 | 2020-08 | This is a community where speakers of the Chinese languages provide translations |
| r/Translation_Fails | 1,167 | 2017-04 | Failures of Translation Software. |
| r/translation_reddit | 606 | 2020-05 | Welcome to Reddit's translation community! This is the place to share any issues you might find with |
| r/TranslationIndustry | 427 | 2016-07 | Subreddit for language industry professionals. |
| r/TranslationJobs | 331 | 2020-10 | Translation Jobs |
| r/suzune_translation | 138 | 2023-05 | translated scenes from the COTE LN about Horikita Suzune and other loner heroines (if I can find the |
| r/translation_test | 미측정 | 2021-05 |  |

### 주제어: `tutoring` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=tutoring&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AmItheAsshole | 24,505,997 | 2013-06 | A catharsis for the frustrated moral philosopher in all of us, and a place to finally find out if yo |
| r/Teachers | 2,363,827 | 2008-12 | Dedicated to open discussion about all things teaching. Please read the rules before posting. Mail s |
| r/gonewildaudio | 2,226,547 | 2012-05 | Gonewildaudio is a place to submit naughty recordings of yourself alone or with your consenting part |
| r/rape_hentai | 1,222,970 | 2020-01 | 2D/Drawn porn that depicts dubcon and noncon. We do not condone actual rape. |
| r/IWantToBeHerHentai2 | 861,735 | 2021-05 | A place for users who enjoy all kinds of hentai or ecchi content that makes them go "I want to be he |
| r/WorkOnline | 759,510 | 2013-07 | A place to talk about making an income online. This includes random jobs, online employers, sites th |
| r/Sat | 673,811 | 2009-04 | A forum to discuss the SAT and forms of preparation for taking the test. Please use this subreddit t |
| r/pornhwa | 539,069 | 2018-10 | Subreddit focusing on 18+ NSFW Manhwa, Pornhwa, Manhua and Adult Webtoons discussions, appreciations |
| r/LSAT | 245,074 | 2009-02 | The Reddit LSAT Forum. The best place on Reddit for LSAT advice.   The Law School Admission Test (LS |
| r/teaching | 189,806 | 2009-05 |  |
| r/IBO | 178,845 | 2010-08 | This is the unofficial subreddit for all things concerning the International Baccalaureate, an acade |
| r/TeachingUK | 58,680 | 2013-08 | A place for teachers and school staff who are based in the UK. |
| r/OnlineESLTeaching | 47,410 | 2018-07 | A place to discuss the companies, practices and experience of teaching English as a Second Language  |
| r/vce | 38,943 | 2010-04 | Divided in ranking, united in struggle. This subreddit will cater to every question, concern and mem |
| r/tutor | 23,450 | 2010-12 | A place to search for a tutor or offer your tutoring services. Also open to discussions or questions |
| r/TutorsHelpingTutors | 22,560 | 2021-09 | Tutors sharing tips, advice &amp; experiences to help improve our lessons!  No self-promoting or adv |
| r/Tutoring | 4,479 | 2009-08 | r/Tutoring is a community for students, parents, and tutors to ask questions, share advice, discuss  |
| r/tutordotcom | 3,279 | 2015-01 | A subreddit to discuss working at tutor.com. |
| r/Settele_Tutoring | 260 | 2020-07 | This forum is for students and tutors who are using Settele Tutoring materials and resources to prep |
| r/Capsim_Tutoring | 254 | 2023-01 | A community for learning and discussing everything related to Capsim simulations (Capstone &amp; Com |
| r/language_tutoring | 181 | 2022-01 | Subreddit for language learners and individual language tutors which might help us/them to find each |
| r/TeenTutoring | 132 | 2013-09 | This is the place to come when you need help learning the material, studying the topic, need an essa |
| r/ComputerTutoring | 62 | 2010-06 |  |
| r/PiTutoring | 18 | 2021-07 | 3.1415926535... you know the drill. |
| r/MathTutoring | 미측정 | 2013-02 | This subreddit is closed. Visit /r/askmath or /r/learnmath instead. |

### 주제어: `nonprofit` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=nonprofit&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/news | 31,486,239 | 2008-01 | The place for news articles about current events in the United States and the rest of the world. Dis |
| r/UpliftingNews | 20,460,011 | 2012-05 | A place to read and share positive and uplifting, feel good news stories. |
| r/politics | 9,225,644 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/antiwork | 2,990,946 | 2013-08 | A subreddit for those who want to end work, are curious about ending work, want to get the most out  |
| r/Conservative | 1,375,054 | 2008-01 | https://x.com/rcondiscord https://discord.gg/conservative |
| r/ApplyingToCollege | 1,334,244 | 2013-08 | r/ApplyingToCollege is the premier forum for college admissions questions, advice, and discussions,  |
| r/Accounting | 1,271,849 | 2009-04 | Primarily for accountants and aspiring accountants to learn about and discuss their career choice. A |
| r/bayarea | 818,249 | 2008-07 | All the best things to do, to see, and discuss in the San Francisco Bay Area! |
| r/sanfrancisco | 668,525 | 2008-01 | Cold summers, thick fog, and beautiful views. Welcome to the subreddit for the gorgeous City by the  |
| r/Austin | 622,022 | 2008-03 | The place for all things Austin, TX. |
| r/Denver | 514,520 | 2008-10 | The place for all things related to the Denver metro area |
| r/SeattleWA | 401,935 | 2012-10 | r/SeattleWA is the active Reddit community for Seattle, Washington and the Puget Sound area! Do you  |
| r/Portland | 385,705 | 2008-05 | They’re not stop signs they’re stoptional. |
| r/nonprofit | 91,899 | 2008-08 | r/Nonprofit is a community for conversations about the opportunities and challenges you face working |
| r/Nonprofit_Jobs | 13,414 | 2012-02 | A discussion board for non-profit/charity/NGO/government/social enterprise employment. |
| r/Nonprofit_Marketing | 4,182 | 2019-03 | Nonprofit Marketing Tips to become a mighty charity |
| r/nonprofits | 2,599 | 2008-10 | r/nonprofits is a community of nonprofit founders, leaders, and anyone curious about running nonprof |
| r/NonprofitStartups | 1,220 | 2016-03 | Tips and Tricks for Nonprofit Startups |
| r/IAmA_Nonprofit | 419 | 2021-04 | Non-Profit AMAs from r/IAmA |
| r/NonprofitSponsorship | 274 | 2015-12 | Nonprofit sponsorship is a unique category of sponsorship. While corporations may be eager to sponso |
| r/Nonprofitprofessional | 234 | 2024-08 | Welcome to our community, designed exclusively for nonprofit professionals like you! Here, you can s |
| r/NonprofitExit | 104 | 2022-08 |  |
| r/NonprofitITManagement | 104 | 2025-07 | r/NonprofitITManagement is a community for nonprofit IT professionals, accidental techies, and nonpr |
| r/NonprofitFundraising | 95 | 2021-12 |  |
| r/NonprofitFundraisers | 62 | 2025-03 | Please ask your questions and share your experience to help others raise the funds their organizatio |

### 주제어: `church tech` (22건)
URL: https://www.reddit.com/subreddits/search.json?q=church%20tech&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/atheism | 2,964,587 | 2008-01 | Welcome to r/atheism, the web's largest atheist forum. All topics related to atheism, agnosticism an |
| r/conspiracy | 2,406,468 | 2008-01 | This is a forum for free thinking and for discussing issues which have captured your imagination. Pl |
| r/talesfromtechsupport | 781,637 | 2011-04 | Welcome to Tales From Tech Support, the subreddit where we post stories about helping someone with a |
| r/Christianity | 698,199 | 2008-01 | /r/Christianity is a subreddit to discuss Christianity and aspects of Christian life. All are welcom |
| r/exmormon | 346,716 | 2009-06 | A forum for ex-mormons and others who have been affected by Mormonism to get support and share news, |
| r/TrueChristian | 213,374 | 2012-05 | We exist to provide a safe haven for all followers of Jesus Christ to discuss God, Jesus, the Bible, |
| r/livesound | 139,506 | 2009-12 | This subreddit is dedicated to Live Sound Reinforcement Professionals and a discussion of topics rel |
| r/latterdaysaints | 71,013 | 2012-06 | Welcome to /r/latterdaysaints, a sub for members and friends of The Church of Jesus Christ of Latter |
| r/scientology | 46,096 | 2008-01 | A sub for the discussion of all things Scientology related. |
| r/mormon | 44,973 | 2008-08 | /r/Mormon is a subreddit for articles and topics of interest to people interested in Mormon themes.  |
| r/aoe3 | 34,645 | 2010-11 | Welcome to /r/AoE3. This is a platform to discuss everything Age of Empires 3. If you have any quest |
| r/techn9ne | 11,007 | 2011-02 | Aaron Dontez Yates, better known by his stage name Tech N9ne (pronounced "Tech Nine"), is a rapper f |
| r/DevelopmentSLC | 7,030 | 2020-02 | A forum for news and conversation on urbanism, land use, and urban development in Salt Lake City and |
| r/churchtech | 6,118 | 2012-09 | This sub is a place to discuss anything and everything involving church tech and production. Everyth |
| r/DesertTech | 2,114 | 2014-05 | This is a subreddit for fans of Desert Tech/ Desert Tactical Arms and their next generation bullpup  |
| r/ChurchSoundGuys | 909 | 2020-02 | This subreddit was born from r/dankchristianmemes. This is a place where church or non church sound  |
| r/NZMetaHub | 846 | 2012-09 | The hub of New Zealand related subreddits and meta-discussion thereof. |
| r/mormon_letters | 213 | 2017-01 | An archive of official letters, notices, and other communications from the LDS Church (Mormon). |
| r/ExWorshipLeader | 177 | 2022-05 | This is a place for former evangelical worship leaders, worship pastors, worship musicians, church m |
| r/churchTechnicians | 93 | 2025-05 | 🎚️ A place for church techs! Sound, lighting, video, streaming - ask questions, share your setups, a |
| r/churchtechweekly | 60 | 2012-08 | The weekly show discussing all manner of church technology; sound, lighting, video and projection. H |
| r/christiantech | 35 | 2020-04 | This is a place for all tech related news and how it relates to Christianity. This can be a place to |

### 주제어: `event planning` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=event%20planning&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AmItheAsshole | 24,505,997 | 2013-06 | A catharsis for the frustrated moral philosopher in all of us, and a place to finally find out if yo |
| r/politics | 9,225,644 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/MMA | 3,654,144 | 2008-03 | A subreddit for all things Mixed Martial Arts. |
| r/conspiracy | 2,406,468 | 2008-01 | This is a forum for free thinking and for discussing issues which have captured your imagination. Pl |
| r/weddingplanning | 1,579,676 | 2010-06 | Discuss your personal wedding planning here! Please be sure to check out our rules. |
| r/FUTMobile | 140,025 | 2015-03 | Welcome to the FUTMobile Subreddit! We are here to provide all FC Mobile players a place to get news |
| r/ExecutiveAssistants | 68,294 | 2015-04 | This subreddit is for Executive Assistants to share resources, tips, stories, ask questions, or vent |
| r/LabGroupSales | 49,225 | 2022-10 | Welcome! This sub is for lab gemstone jewelry and lab diamond group sales as part of the r/synthetic |
| r/SCBuildIt | 39,562 | 2014-12 | This is an unofficial community for the EA freemium mobile game Simcity BuildIt. While SimCity Build |
| r/eastside | 33,158 | 2011-02 | A place for the many communities east of Seattle, Wa to have a place of their own!  Included but cer |
| r/partyplanning | 30,435 | 2012-05 | A place to get help planning your upcoming party, share ideas and tips, post party photos, and more! |
| r/Constructedadventures | 20,038 | 2019-01 | This is a place to go when you're planning an immersive treasure/scavenger hunt, elaborate surprise  |
| r/EventProduction | 17,010 | 2013-01 | r/EventProduction is a subreddit for those of us who plan, coordinate and carry out events. Anything |
| r/lanparty | 16,868 | 2010-01 |  |
| r/EventPlanners | 11,096 | 2012-11 | A place where Event Planners can discuss events with other Event Planners and event-related professi |
| r/eventplanning | 1,161 | 2012-10 |  |
| r/plananevent | 471 | 2013-02 | Information about planning an event, planning a conference, planning parties, promoting events with  |
| r/weddingandpartyideas | 340 | 2015-02 | Ideas and tips for planning a memorable wedding, party, shower or corporate event. |
| r/EventTechMasters | 230 | 2016-07 | Everything you wanted to know about event tech, event planning, and more. |
| r/TomorrowlandThaiIand | 124 | 2025-09 | This community is for Tomorrowlad fans to discuss and planning for Tomorrowland Thailand event. You  |
| r/CEPC | 78 | 2014-10 | The CEPC is an event planning committee of the Lords of Minecraft server. This committee is not affi |
| r/239MTG | 39 | 2019-04 | Magic the gathering group for people who live in SWFL for Trading, Selling, Event Planning and all t |
| r/Eventmanagement_India | 30 | 2026-02 | Welcome to the Event Management India. Through this community , we will share real industry insights |
| r/ColoradoBisexy | 미측정 | 2025-07 | Started by Bisum and ColoradoWife, this is a private, invite-only subreddit for other bi couples and |
| r/PBCalendar2019 | 미측정 | 2018-08 | Planning Subreddit for the Polandball Day-to-Day Calendar 2019 Event |

### 주제어: `wedding planning` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=wedding%20planning&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AskReddit | 59,286,660 | 2008-01 | r/AskReddit is the place to ask and answer thought-provoking questions. |
| r/AmItheAsshole | 24,505,998 | 2013-06 | A catharsis for the frustrated moral philosopher in all of us, and a place to finally find out if yo |
| r/relationships | 3,733,291 | 2008-07 | /r/Relationships is a community built around helping people and the goal of providing a platform for |
| r/JUSTNOMIL | 1,944,057 | 2015-02 | A place to post about your MIL or Mother who is just the *worst*. Come for support, come for advice, |
| r/weddingplanning | 1,579,676 | 2010-06 | Discuss your personal wedding planning here! Please be sure to check out our rules. |
| r/raisedbynarcissists | 1,100,019 | 2013-02 | This is a support group for people raised by abusive parents (with toxic, self-absorbed or abusive p |
| r/weddingshaming | 1,002,589 | 2018-08 | A place to shame wedding themes, brides, grooms, wedding party, in-laws, outlaws, guests, Uncle Bob, |
| r/wedding | 430,757 | 2008-04 | For those in the thick of wedding planning, we've got you :) Please read our new rules + FAQ! |
| r/Weddingsunder10k | 239,082 | 2012-12 | Due to inflation, we've adjusted the budget to weddings with $20,000 or less. Share tips, ideas, and |
| r/DesiWeddings | 171,072 | 2015-12 | Welcome to Desi Weddings! A subreddit to give desi brides, grooms, and guests a platform to ask ques |
| r/weddingdrama | 157,197 | 2017-12 | The rules of this sub have changed recently, check them out before posting!  Recently attended a wed |
| r/weddingdress | 149,963 | 2011-10 | Looking for the dress of your dreams? Or a dupe that you can actually afford? Need a gut check alter |
| r/WeddingsPhilippines | 70,724 | 2021-04 | To help future brides choose their suppliers. Feel free to also leave your reviews, questions and su |
| r/Waiting_To_Wed | 68,710 | 2019-05 | Community for all the people in a stagnant relationship. Whether you’re in a relationship with no pr |
| r/BigBudgetBrides | 46,466 | 2020-12 | This is a community for brides, grooms, or anyone getting married with big wedding budgets to ask qu |
| r/WedditNYC | 34,470 | 2015-08 | A place for questions, answers, raving, and otherwise discussing weddings and wedding planning in an |
| r/TrollXWeddings | 18,055 | 2014-06 | Reddit's home for wedding planning memes! |
| r/AusWeddingPlanning | 7,764 | 2015-07 | The best place for people getting married in Australia to talk all things weddings and wedding plann |
| r/Chicagoweddings | 6,093 | 2016-01 | This is a subreddit for wedding planning advice, stories, and vendor listings specific to the Chicag |
| r/weddingplanningsnark | 3,696 | 2023-01 | A place to roll your eyes at the nightmare that is wedding planning |
| r/MissToMrsBox | 473 | 2019-04 | A wedding subscription box for brides-to-be. Receive monthly gifts to pamper yourself, while helping |
| r/secularweddings | 260 | 2014-09 | tips and ideas for meaningful secular wedding ceremonies |
| r/THwedding | 41 | 2013-08 | A place to post links and what not for the wedding |
| r/ModernWeddingPlanning | 27 | 2026-01 | A community where couples and vendors can exchange and share their experience and expertise. In many |
| r/WeddingPlanningMODS | 미측정 | 2015-07 |  |

### 주제어: `travel agent` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=travel%20agent&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/WritingPrompts | 18,868,836 | 2010-09 | Writing Prompts. You're a writer and you just want to flex those muscles? You've come to the right p |
| r/travel | 14,375,385 | 2008-01 | r/travel is a community about exploring the world. Your pictures, questions, stories, or any good co |
| r/politics | 9,225,644 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/soccer | 8,761,749 | 2008-05 | The football subreddit. For news, results, and discussion about the beautiful game. |
| r/TravelHacks | 5,761,346 | 2014-03 | Cheap traveling, ways to get around, tips &amp; tricks, etc.  For general location advice such as wh |
| r/solotravel | 4,561,331 | 2010-07 | A place for all of those interested in solo travel to share their experiences and stories! |
| r/india | 3,469,844 | 2008-01 | The Official Subreddit for India |
| r/weddingplanning | 1,579,676 | 2010-06 | Discuss your personal wedding planning here! Please be sure to check out our rules. |
| r/Cruise | 1,540,153 | 2008-09 | Welcome to /r/Cruise! This is a place to talk about your upcoming cruise, your cruise experience, an |
| r/LegalAdviceUK | 1,301,848 | 2014-07 | LegalAdviceUK exists to provide help for those in need of legal support in England, Scotland, Wales  |
| r/TalesFromTheFrontDesk | 1,047,177 | 2013-03 | A place where people in a front desk / reception position (usually hotels, but others are acceptable |
| r/antiMLM | 854,603 | 2011-09 | Multi Level Marketing (MLM) schemes are a drain on our society. Its participants either build the py |
| r/WaltDisneyWorld | 781,434 | 2012-01 | Welcome to the Most Magical Subreddit on Earth! Come share your love of all things Walt Disney World |
| r/churning | 669,645 | 2012-12 | A place to discuss strategies for opening and closing credit cards to earn bonuses and maximize rewa |
| r/asmr | 330,779 | 2011-02 | This subreddit was created to share videos that elicit this sensation (either intentionally or unint |
| r/royalcaribbean | 165,141 | 2014-05 | The unofficial subreddit to chat about all the WOW moments while sailing with Royal! Check out the p |
| r/AllInclusiveResorts | 129,310 | 2019-03 | A place dedicated to sharing experiences, making recommendations and seeking opinions related to all |
| r/chubbytravel | 92,452 | 2022-12 | ChubbyTravel is a friendly and welcoming place to discuss luxury travel, properties and destinations |
| r/FATTravel | 79,792 | 2019-05 | For those of us who like to spend excessive amounts of money on travel. This board is run by a trave |
| r/dcl | 64,003 | 2013-01 | A subreddit for those who love sailing the seven seas with Mickey Mouse and friends. Share stories,  |
| r/VirginVoyages | 53,204 | 2019-02 | Painted skies and rolling Caribbean waves. Restorative mornings on pink Mediterranean beaches and ne |
| r/travelagents | 26,616 | 2012-06 | This subreddit is for current or aspiring travel agents/travel advisors who help clients plan and bo |
| r/TravelAgent | 4,828 | 2012-01 |  |
| r/ADVBhutan | 75 | 2008-07 |  |
| r/TravelAgency | 67 | 2021-02 | If you need a travel agent, you've come to the right place! |

### 주제어: `trucking` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=trucking&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/Futurology | 21,688,722 | 2011-12 | A subreddit devoted to the field of Future(s) Studies and evidence-based speculation about the devel |
| r/politics | 9,225,645 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/canada | 4,322,001 | 2008-01 | Welcome to Canada’s subreddit! This is the place to engage on all things Canada. Nous parlons en ang |
| r/EliteDangerous | 385,955 | 2012-11 | The official unofficial subreddit for Elite Dangerous, we even have devs lurking the sub!  Elite Dan |
| r/Truckers | 348,058 | 2011-12 | The best trucker subreddit out there |
| r/snowrunner | 174,490 | 2019-10 | The unofficial subreddit for SnowRunner, an off-road driving simulator that takes you to the extreme |
| r/trucksim | 156,831 | 2011-02 | Welcome to TruckSim Subreddit, the largest and definitive community for trucking simulators and SCS  |
| r/Yogscast | 135,630 | 2011-04 | Honeydew Inc. Public Relations Sector |
| r/RetroBowl | 115,785 | 2020-01 | Official unofficial subreddit for discussing Retro Bowl and Retro Bowl College |
| r/SelfDrivingCars | 113,472 | 2012-06 | News and discussion about Autonomous Vehicles and Advanced Driving Assistance Systems (ADAS). |
| r/logistics | 70,880 | 2009-05 | This is a place to discuss all things related to logistics. Logistics is a broad category that may p |
| r/FreightBrokers | 45,496 | 2014-06 | This is a community for freight brokers to discuss the industry with their colleagues. |
| r/uktrucking | 21,676 | 2015-02 | A place for UK Truckers and UK Transport. News, discussion, rants, humour, all fuelled by vending ma |
| r/HotShotTrucking | 20,330 | 2019-08 | Hot Shot Trucking is a subreddit for drivers to discuss the industry, trucks, trailers, and anything |
| r/CDLTruckDrivers | 9,167 | 2018-07 | This Subreddit is for CDL Truck Drivers - new, old, potential - that want to post information about  |
| r/Truckingvoyeur | 4,700 | 2025-08 | To all of those that are willing and brave enough to flash a trucker, thanks! This page is dedicated |
| r/TruckingQuestions | 4,493 | 2014-09 |  |
| r/Trucking_Fails | 4,238 | 2014-11 | Swift and other trucking companies failing miserably. You had one job! |
| r/TruckingStartups | 1,250 | 2025-05 | Starting your own trucking business? This is the hub for new and future carriers building from the g |
| r/Healthy_Trucking | 1,025 | 2016-12 | Healthy advice on how to stay fit for those who travel down the road and don't always have the best  |
| r/FlatbedTrucking | 834 | 2014-02 | For everything about flatbed trucking |
| r/Trucking_Reality | 677 | 2020-09 | Reality Of Trucking No Censorship |
| r/Oversize_Trucking | 369 | 2020-11 | Anything heavy, long, wide, or tall, it belongs here!  Here to get that niche group of people togeth |
| r/truckingusa | 148 | 2022-01 |  |
| r/Trucking | 미측정 | 2008-09 | **This Sub Private**  **Please head over to /r/Truckers**  Verified Professional Drivers only  https |

### 주제어: `construction` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=construction&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/worldnews | 47,499,619 | 2008-01 | A place for major news from around the world, excluding US-internal news. |
| r/todayilearned | 41,563,654 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/pics | 33,494,463 | 2008-01 | A place for photographs, pictures, and other images. |
| r/politics | 9,225,645 | 2007-08 | /r/Politics is for news and discussion about U.S. politics. |
| r/Minecraft | 8,727,762 | 2009-06 | ƚibbɘЯ no ƚʇɒɿɔɘniM |
| r/2007scape | 1,380,057 | 2013-02 | The community for Old School RuneScape discussion on Reddit.  Join us for game discussions, tips and |
| r/toronto | 926,521 | 2008-05 | News, People, Places, Events, Pictures, and Discussions on Toronto; Canada's Business and Financial  |
| r/Construction | 582,533 | 2008-06 | A place for **construction professionals only** to discuss the industry.    Anybody working or inter |
| r/Homebuilding | 302,172 | 2012-03 | This sub is for discussion and questions concerning all aspects of the home building process - wheth |
| r/WarshipPorn | 266,574 | 2012-01 | Your subreddit for the finest warship pictures and art from any era in history.   Please keep all di |
| r/rollercoasters | 147,786 | 2010-07 | Discussion, News and Updates from the world of Amusement Parks and Rollercoasters! |
| r/Planetside | 91,316 | 2010-09 | Subreddit for discussion of the PlanetSide franchise, a series of MMOFPS games.  PlanetSide 2 releas |
| r/ConstructionManagers | 55,923 | 2018-06 | A community for those in the construction management field to network and share ideas.  Join the AEC |
| r/ConstructionCock | 42,797 | 2021-10 | Community for cock in construction sites 🏗. All blue collar cock is welcome here. |
| r/ConstructionPorn | 19,528 | 2011-08 | The beauty of buildings in the middle of construction is that the spot will never be the same again. |
| r/ConstructionTech | 17,562 | 2018-10 | This is a place for construction professionals to talk about new tech in the field |
| r/ConstructionMNGT | 8,077 | 2014-05 | This subreddit is dedicated to professionals, students, and enthusiasts in the construction manageme |
| r/WomenInConstruction | 1,989 | 2021-01 | A place for women to talk about construction, discuss their experiences in the industry, ask any que |
| r/ConstructionUK | 1,455 | 2018-09 | A place to discuss (and sometimes make fun of) the construction industry in the UK. This subreddit i |
| r/HomeConstruction | 583 | 2021-05 | A place to discuss home construction ideas, helpful tips, proud moments and cautionary tales. |
| r/ConstructionDetails | 501 | 2024-11 | A place to share and ask questions about construction details and how to build stuff |
| r/AskConstruction | 466 | 2023-09 | Welcome to /AskConstruction, a subreddit dedicated to sharing and discussing helpful tips, tricks, a |
| r/News_Construction | 443 | 2020-11 | Fresh and trending news about Construction industry business, finance, employment, product, technolo |
| r/ConstructionPictures | 75 | 2015-07 | Amateur Pictures From Construction. |
| r/ConstructionFails | 미측정 | 2017-02 | Content related to construction failures |

### 주제어: `farming` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=farming&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/DestinyTheGame | 3,372,662 | 2012-12 | Welcome to Destiny Reddit! This sub is for discussing Bungie's Destiny 2 and its predecessor, Destin |
| r/wow | 3,153,602 | 2008-06 | World of Warcraft on Reddit! |
| r/2007scape | 1,380,057 | 2013-02 | The community for Old School RuneScape discussion on Reddit.  Join us for game discussions, tips and |
| r/pathofexile | 1,075,596 | 2011-04 | Discussion about Path of Exile, a free ARPG made by Grinding Gear Games |
| r/Warframe | 1,011,047 | 2012-08 | Reddit community and fansite for the free-to-play third-person co-op action shooter, Warframe. The g |
| r/ClashOfClans | 988,397 | 2012-08 | Welcome to the subreddit dedicated to the mobile strategy game Clash of Clans! |
| r/borderlands3 | 437,733 | 2012-09 | The Place For Everything Borderlands 3 ! News, Speculations, Memes, Artwork...  You name it! |
| r/ClashOfClansRecruit | 259,483 | 2014-02 | Want to advertise your Clash Of Clans clan? Looking for a new clan? Post it here! |
| r/Borderlands2 | 250,982 | 2011-08 | The Borderlands 2 Reddit. Post and discuss anything related to Borderlands 2. |
| r/farmingsimulator | 220,514 | 2012-10 | Dedicated to everything Farming Simulator by GIANTS Software |
| r/farming | 214,665 | 2009-01 |  |
| r/HypixelSkyblock | 148,197 | 2019-06 | The official unofficial Hypixel Skyblock subreddit! [Not affiliated with the Hypixel Network.] |
| r/farmingthebestgreens | 84,239 | 2025-07 | we are a online store that sells everything from fruit,vegetable and flower seeds for your garden to |
| r/PuzzleAndDragons | 51,536 | 2013-01 | Subreddit for the popular mobile game "Puzzle &amp; Dragons". Discuss tips and strategies, share you |
| r/urbanfarming | 28,821 | 2010-08 |  |
| r/verticalfarming | 18,159 | 2013-03 | Vertical farms grow plants indoors on multiple levels. By precisely controlling variables, they can  |
| r/Yield_Farming | 16,792 | 2020-08 | Dedicated resource for all things yield farming, decentralized finance and ethereum |
| r/farmingsimulator25 | 16,597 | 2024-06 | Dedicated to everything Farming Simulator25 by GIANTS Software |
| r/KarmaFarmingSlut | 12,238 | 2026-03 | Welcome to KarmaFarmingSlut 🔥  Shameless? Absolutely. Here, we embrace the art of earning karma the  |
| r/OrganicFarming | 11,264 | 2012-10 | Community for organic farmers. Topics must relate directly to farming |
| r/SuburbanFarming | 8,839 | 2010-06 | This community is for everyone who enjoys gardening and farming, particularly in the suburbs. Come c |
| r/FarmingUK | 2,586 | 2021-07 | A community for farmers based within the UK. A place to share information, media and anything else r |
| r/FlowerFarming | 1,082 | 2020-05 | A place for flower farmers to share info, post pictures and learn about flower farming. |
| r/NaturalFarming | 1,055 | 2012-12 | "Natural Farming" refers to a philosophy and set of principles for the cultivation of food for human |
| r/FarmingGames | 487 | 2022-10 | Subreddit dedicated to the Farming Sim genre. Discuss farming games, or games about gardening and ot |

### 주제어: `beekeeping` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=beekeeping&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/todayilearned | 41,563,655 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/pics | 33,494,463 | 2008-01 | A place for photographs, pictures, and other images. |
| r/videos | 26,860,013 | 2008-01 | Reddit's main subreddit for videos.  Please read the sidebar below for our rules. |
| r/Minecraft | 8,727,762 | 2009-06 | ƚibbɘЯ no ƚʇɒɿɔɘniM |
| r/homestead | 3,532,352 | 2010-12 | Ponds, barns, livestock, gardens, food preservation, fishing, hunting, tractors, pigs, chickens, cat |
| r/rickandmorty | 2,835,067 | 2012-05 | For fans of Rick &amp; Morty. |
| r/vegan | 1,977,936 | 2008-03 | Veganism: A philosophy and way of living which seeks to exclude—as far as is possible and practicabl |
| r/feedthebeast | 643,646 | 2012-09 | The subreddit for all things related to Modded Minecraft for Minecraft Java Edition  ---  This subre |
| r/Permaculture | 369,777 | 2008-07 | A community for like-minded individuals to discuss permaculture and sustainable living. Permaculture |
| r/Beekeeping | 243,361 | 2009-02 | r/Beekeeping - Beekeeping education and help, with kindness. |
| r/mead | 206,176 | 2009-11 | Welcome to /r/Mead. Be friendly and civil! |
| r/SelfSufficiency | 155,563 | 2009-06 | Self-sufficiency is anything that helps you reduce the critical dependencies in life through self-em |
| r/bees | 142,278 | 2008-12 | Highlighting the beauty and importance of our little bee friends. Putting a greater focus on the wor |
| r/VintageStory | 100,355 | 2017-04 | Official subreddit of the lovingly made indie sandbox voxel survival and exploration game, in active |
| r/codyslab | 18,571 | 2015-09 | Alright everyone, welcome to the official Cody's Lab subreddit! |
| r/Beekeepingbasics | 2,404 | 2019-11 | Become better beekeeper |
| r/BeekeepingVideos | 1,990 | 2017-09 | The Beekeeping Videos Reddit |
| r/beekeepingUK | 1,530 | 2020-07 | This subreddit is dedicated to the art and science of beekeeping in the United Kingdom. Whether you' |
| r/TopBarBeekeeping | 644 | 2018-08 | If you are looking for information about top bar beekeeping, this is the subreddit for you. Join our |
| r/NaturalBeekeeping | 311 | 2020-03 | A place to talk about natural beekeeping practices and advice for other beekeepers to share |
| r/Beekeeping_Ireland | 114 | 2023-07 | A place to discuss beekeeping in Ireland |
| r/NC_Beekeeping | 88 | 2022-08 | NC online beekeeping community |
| r/BeekeepingUA | 21 | 2025-09 | 🔵Спільнота для українських пасічників та любителів бджіл. 🔵Ділимось досвідом, порадами, секретами па |
| r/BeekeepingIndia | 20 | 2021-08 | नमस्ते This is a community of beekeepers in India. |
| r/beekeepingGW | 12 | 2026-06 | Show it all off in your apiary! 🐝🐝🐝 |

### 주제어: `aquarium` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=aquarium&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/pics | 33,494,463 | 2008-01 | A place for photographs, pictures, and other images. |
| r/Minecraft | 8,727,762 | 2009-06 | ƚibbɘЯ no ƚʇɒɿɔɘniM |
| r/Aquariums | 1,534,895 | 2009-11 | The subreddit for anything related to aquariums! Come here to enjoy pictures, videos, articles and d |
| r/PlantedTank | 429,918 | 2011-10 | A place for aquatic flora and fauna enthusiasts! Whether you have a question to ask or a planted tan |
| r/bettafish | 341,910 | 2012-06 | A subreddit for all things related to our colorful finned friends. Check the wiki for care info! |
| r/shrimptank | 261,641 | 2012-10 | This is the subreddit for all things pet shrimp-related. Both saltwater and freshwater shrimp, tanks |
| r/Aquascape | 218,310 | 2012-10 | A central hub for Aquascaping techniques, articles, news, and more.  This Subreddit is meant to teac |
| r/shittyaquariums | 170,055 | 2015-12 | Now with flair!   Find a shitty aquarium on the internet or in the wild? Post it here! |
| r/aquarium | 169,496 | 2009-12 | The premier community for aquarium hobbyists and aquascapers of all experience levels. Whether you m |
| r/ReefTank | 161,161 | 2011-07 | A friendly place to discuss and show off all things saltwater aquarium related! |
| r/AquaSwap | 119,462 | 2012-02 | A friendly international place where everything aquatic can be traded, sold, bought, or given away! |
| r/aquaponics | 109,202 | 2010-02 | The symbiotic cultivation of plants and aquatic animals in a recirculating environment.  Below are s |
| r/fishtank | 95,011 | 2009-12 | A place to connect with fellow fish lovers, share photos, videos, and help new fish keepers! |
| r/AquariumMemes | 46,698 | 2017-02 | A place for memes related to aquariums and fish keeping. |
| r/freshwateraquarium | 34,269 | 2016-12 | A subreddit dedicated to the keeping of freshwater aquariums. |
| r/BlackwaterAquarium | 22,929 | 2018-01 | A subreddit dedicated to the keeping of blackwater aquariums. |
| r/SaltwaterAquariumClub | 22,807 | 2014-11 |  |
| r/AquariumHelp | 13,964 | 2019-05 | A place for aquarists to go for help. Need help with sick fish, dying plants, or water quality? This |
| r/AquariumPorn | 8,366 | 2012-04 |  |
| r/AquariumFish | 7,234 | 2008-11 |  |
| r/PlantedAquarium | 3,334 | 2013-07 |  |
| r/AquariumBuilding | 2,211 | 2013-09 | r/AquariumBuilding is a subreddit dedicated to DIY aquaria. Building, repairing or leaky aquariums. |
| r/AquariumShrimp | 1,326 | 2018-07 | I set this Aquarium Shrimp group up so you can showcase your shrimp, teach people new things, ask qu |
| r/AquariumBeginners | 371 | 2024-01 | A place where any and all questions about starting a home aquarium are welcome! |
| r/NatureAquarium | 239 | 2017-03 | Not just an aquarium, but a work of art meant to inspire, soothe, contemplate and wonder. Nature aqu |

### 주제어: `reptiles` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=reptiles&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/aww | 37,842,089 | 2008-01 | Things that make you go AWW! -- like puppies, bunnies, babies, and so on...  Feel free to post origi |
| r/snakes | 984,017 | 2010-07 | A place for snake owners and lovers to share snake related stories, pictures, advice, and ask questi |
| r/BeardedDragons | 738,937 | 2011-07 | A home to talk about all things Bearded Dragons! |
| r/MortalKombat | 482,747 | 2010-04 | /r/MortalKombat is the OFFICIAL subreddit of Mortal Kombat 1, released in September 2023, and a gras |
| r/Paleontology | 322,200 | 2009-03 | A science-based community for discussing fossil findings, prehistoric life, and ancient ecosystems. |
| r/reptiles | 255,670 | 2009-05 | A cozy place for anyone who loves cold-blooded creatures of the world. |
| r/ballpython | 184,364 | 2011-08 | Python Regius. Royal Python. Ball Python. We love them by any name! |
| r/herpetology | 180,952 | 2009-12 | Herpetology is the study of reptiles and amphibians. Posts range from talking about wild animals and |
| r/leopardgeckos | 170,603 | 2011-06 | A subreddit dedicated to the love of leopard geckos. AFTs, cave geckos, banded geckos, and other rel |
| r/PlanetZoo | 156,676 | 2016-10 | Welcome to /r/PlanetZoo! The largest subreddit for Frontier's Planet Zoo and the coming soon Planet  |
| r/jurassicworldevo | 130,751 | 2017-08 | The unofficial subreddit for **Jurassic World Evolution**, a game series created by Frontier Develop |
| r/scalieporn | 122,782 | 2016-02 | **This subreddit is for any dragon, reptile and scalie fan out there!** *Here you can find images, l |
| r/CrestedGecko | 104,217 | 2012-12 | Subreddit dedicated to Crested Geckos - discussions, pictures, questions, videos, art, and more!  We |
| r/mkxmobile | 40,782 | 2015-03 | Come discuss strategies, questions, and kard kollections for Mortal Kombat Mobile! |
| r/Peripheryband | 21,298 | 2014-12 | Everything Periphery related and more. |
| r/Aliens_UFOs_Reptiles | 4,179 | 2023-10 | A place for presenting evidence for Aliens/UFO's/Reptiles |
| r/VenomousReptiles | 885 | 2015-10 | For keepers and enthusiasts of venomous reptiles. |
| r/ReptilesLover | 835 | 2022-02 | r/ReptilesLover is a subreddit for sharing Videos &amp; Clips related to Reptiles. If you are a true |
| r/ClintsReptiles | 388 | 2021-01 | (unofficial) place for all things Clint’s Reptiles! |
| r/reptilesUK | 148 | 2021-08 | Working on finding various UK breeders and reptile enthusiasts as the online forums and websites see |
| r/MichiganReptiles | 113 | 2021-11 | I created this group for Michigan reptile lovers/breeders to sell, rehome, and share pictures of the |
| r/CanadaReptiles | 78 | 2015-03 | A place for people from Canada to share, stories, information, pictures and videos of their cold blo |
| r/derpy_reptiles | 60 | 2021-10 | A place to post your reptiles who do not have a thought behind those eyes |
| r/RaisingReptiles | 36 | 2024-06 | Reptile enthusiasts and owners welcome |
| r/LaughingReptiles | 미측정 | 2013-01 | Only reptiles, with laughing text |

### 주제어: `board game design` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=board%20game%20design&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/woodworking | 6,175,162 | 2008-08 | Woodworking is your worldwide home for discussion of all things woodworking, carpentry, fine furnitu |
| r/boardgames | 5,440,470 | 2008-09 | The #1 Reddit source for news, information, and discussion about modern board games and board game c |
| r/3Dprinting | 3,400,174 | 2010-03 | /r/3DPrinting is a place where makers of all skill levels and walks of life can learn about and disc |
| r/graphic_design | 2,914,325 | 2008-09 | A collaborative learning community for graphic designers at any stage, focused on education, mentors |
| r/PixelArt | 2,684,782 | 2008-08 | We welcome all kinds of posts about pixel art here, whether you're a first timer looking for guidanc |
| r/gamedev | 2,045,367 | 2008-05 | The subreddit covers various game development aspects, including programming, design, writing, art,  |
| r/fountainpens | 455,870 | 2010-08 | /r/fountainpens - A community for fountain pen enthusiasts, from the novice to the collector.   Plea |
| r/gamedesign | 298,174 | 2008-06 | For topics related to the design of games for interactive entertainment systems - video games, board |
| r/HungryArtists | 294,654 | 2013-04 | HungryArtists is an online community of freelance artists, designers and illustrators all looking to |
| r/DesignJobs | 195,560 | 2011-09 | Some redditors are skilled professionals, some redditors need skilled professionals.    Scroll down  |
| r/Boardgamedeals | 132,017 | 2013-10 | Deal posts only.  Affiliate links are not allowed.  Self promoting posts are limited to one post per |
| r/tabletopgamedesign | 102,848 | 2011-10 | All things related to *designing* Board Games, Card Games, RPGs &amp; more! |
| r/soloboardgaming | 101,719 | 2014-05 | All about exploring, discussing, and playing board games solo... as in solitary, alone, one-player,  |
| r/boardgamescirclejerk | 50,265 | 2012-05 | #8 in Top 10 Circlejerks that begin with the letter B |
| r/BoardGameExchange | 36,981 | 2014-04 | Welcome to the r/BoardGameExchange market, the #1 trading community for tabletop games on Reddit. Tr |
| r/BoardgameDesign | 36,211 | 2011-08 | Welcome to the premier hub for Board Game, Tabletop Game, and Card Game design on Reddit!    Here, y |
| r/boardgame | 12,398 | 2013-02 | A subreddit to discuss boardgames |
| r/boardgameupgrades | 11,876 | 2018-02 | A place to post and discuss upgrades to board games. 3D Printing, foamcore, organization, DIY, varia |
| r/RedecorHomeDesignGame | 10,204 | 2020-08 | A subreddit for fans of the game “Redecor - Home Design.” We are not affiliated with the game’s owne |
| r/DesignHomeGame | 7,917 | 2017-01 | A sub for fans of the mobile game app Design Home. All things submitted should be related to the gam |
| r/DarkSoulsTheBoardGame | 7,204 | 2016-04 | Dark Souls™ - The Board Game.  Created by Steamforged Games.  Prepare to Die. |
| r/DuneBoardGame | 3,690 | 2019-12 | For fans of Dune board gaming. |
| r/OathswornBoardGame | 2,586 | 2019-08 | Oathsworn is a tabletop game for 1-4 players with deep narrative choices and rich miniature combat e |
| r/BoardGameMakers | 210 | 2020-08 | Hello! This is a community for sharing your board game projects, seeking for project-partners, getti |
| r/BoardGameCons | 192 | 2015-08 | Wouldn't it be nice to know when to sign-up, or book a hotel for all those conventions that are goin |

### 주제어: `tabletop rpg` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=tabletop%20rpg&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/AskReddit | 59,286,668 | 2008-01 | r/AskReddit is the place to ask and answer thought-provoking questions. |
| r/DnD | 4,281,745 | 2009-10 | A subreddit dedicated to the various iterations of Dungeons &amp; Dragons, from its First Edition ro |
| r/Fallout | 2,029,334 | 2008-10 | The Fallout Network's Subreddit for the entire franchise. From the first games that paved the way to |
| r/rpg | 1,594,589 | 2008-01 | A subreddit for all things related to tabletop roleplaying games |
| r/SCP | 810,498 | 2009-08 | Secure, Contain, Protect / Official subreddit of the SCP Wiki collaborative-fiction project / scpwik |
| r/DungeonsAndDragons | 670,579 | 2009-04 | /r/DungeonsAndDragons is a community dedicated to the tabletop RPG 'Dungeons And Dragons' and it's v |
| r/dragonage | 368,129 | 2009-10 | A community of Dragon Age fans, noobs and ogres. A place for discussion of ALL DA games. |
| r/lfg | 316,295 | 2009-11 | LFG is a place for tabletop gamers to organize groups for the games they love to play. |
| r/rpg_gamers | 270,047 | 2011-09 | RPG_Gamers is a subreddit for fans of all video game RPGs from JRPGs (Final Fantasy, Dragon Quest),  |
| r/DnDIY | 174,869 | 2015-08 | Share your D&amp;D (and other games, too!) DIY projects here! |
| r/KotakuInAction | 165,915 | 2014-08 | KotakuInAction is the main hub for GamerGate on Reddit and welcomes discussion of community, industr |
| r/tabletopgamedesign | 102,848 | 2011-10 | All things related to *designing* Board Games, Card Games, RPGs &amp; more! |
| r/RPGdesign | 102,681 | 2014-04 | A gathering place for anyone, either casually or professionally, designing, hacking, or otherwise wo |
| r/Solo_Roleplaying | 80,597 | 2018-04 | Share your play reports, ask questions, and share your thoughts &amp; insights on the art of playing |
| r/tabletopsimulator | 57,090 | 2014-03 | Tabletop Simulator is the only simulator where you can let your aggression out by flipping the table |
| r/MusicForRPG | 45,581 | 2019-05 | Community to share background music across various genres playlists for our tabletop RPG sessions |
| r/CRPG | 41,568 | 2010-07 | This is Reddit's home for CRPG subgenre!   CRPGs are characterized by the adaptation of tabletop RPG |
| r/tabletop | 38,876 | 2009-01 | A place to discuss everything involving physical tabletop gaming. |
| r/solorpgplay | 23,543 | 2018-10 | Playing Tabletop RPG's with a group is awesome, but not always feasible. Enter Solo RPG Play! Discus |
| r/RPGcreation | 11,792 | 2020-06 | Discord: https://tinyurl.com/rRPGcreation  A warm, inclusive place to discuss RPG design, RPG creati |
| r/MarvelMultiverseRPG | 9,057 | 2021-06 | For all things Marvel Multiverse, the Marvel superhero tabletop RPG. Share your questions, campaigns |
| r/Symbaroum | 7,014 | 2015-11 | The official subreddit for the Swedish dark fantasy RPG Symbaroum, in which fortune seekers and trea |
| r/TabletopRPG | 5,574 | 2013-09 | Table top RPG is a place to discuss, create, and share pen and paper RPGs. |
| r/rpgfightclub | 32 | 2018-09 | Role Playing Game Group - resources for, and currently playing and discussing dnd, dungeons and drag |
| r/IlliaTabletopRPG | 19 | 2020-11 | I’m the creator of a tabletop in-progress called Illia! Here’s a subreddit to discuss it, and for me |

### 주제어: `cosplay` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=cosplay&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/gaming | 47,208,729 | 2007-09 | The Number One Gaming forum on the Internet. |
| r/OnePiece | 5,311,184 | 2010-01 | Welcome to r/OnePiece, the community for Eiichiro Oda's manga and anime series One Piece. From the E |
| r/Genshin_Impact | 3,879,938 | 2019-06 | This is the official community for Genshin Impact (原神), the latest open-world action RPG from HoYove |
| r/cosplay | 2,443,515 | 2008-07 | /r/cosplay: is a community where Cosplayers of all ages, and talent levels can post their work. Read |
| r/cosplaygirls | 1,938,059 | 2011-10 | Welcome to /r/cosplaygirls, a vibrant community dedicated to celebrating the artistry, creativity, a |
| r/nsfwcosplay | 1,714,365 | 2011-07 | Welcome to the Largest Nude Cosplay Subreddit!  A place for Verified NSFW Cosplay Models to showcase |
| r/ChainsawMan | 1,479,726 | 2018-11 | Warning- Too many unmarked spoilers Ahead. The largest Chainsaw Man community on the internet! If yo |
| r/CosplayPornVideos | 1,198,751 | 2018-12 | Videos of hottest NSFW cosplay action |
| r/cosplayers | 1,127,491 | 2012-03 | This is a subreddit specifically for people who cosplay and people looking to cosplay. Want to share |
| r/residentevil | 1,105,613 | 2010-08 | A community for fans of the Capcom series, Resident Evil, (aka Biohazard in Japan). |
| r/cosplaybabes | 1,019,501 | 2014-05 | The unique Subreddit that showing off the hottest babes of cosplay and you can see the special conte |
| r/CosplayForEveryone | 656,475 | 2020-10 | THIS IS A SFW SUBREDDIT! Welcome to r/CosplayForEveryone! This is a Sub for cosplayers of all body t |
| r/cosplaybutts | 618,466 | 2014-09 | Photos of butts in cosplay! |
| r/CosplayLewd | 588,203 | 2018-07 | Subreddit to showcase Lewd/Erotic cosplayers! Made by EroCosplayers for EroCosplayers. Here we welco |
| r/NudeCosplay | 495,902 | 2014-10 | This subreddit is for nude and porn cosplay. SUBSCRIBE AND STAY WITH US. |
| r/CosplayGirlsNSFW | 427,740 | 2020-12 | A community for fans of sexy, adultthemed cosplay where creativity meets NSFW fun. |
| r/CosplayNation | 319,969 | 2020-02 | Place where all Cosplay Girls and Fans of this Art are welcome. Professionals, beginners and fans ha |
| r/cosplayonoff | 171,743 | 2013-10 | Just like /r/onoff but in character. Avatar u/aortao |
| r/CosplayFeet | 150,730 | 2014-12 | There are many wonderful and sexy cosplayers out there making foot-centric content, post their conte |
| r/CosplayHelp | 106,286 | 2013-10 | This subreddit is for anyone who needs help with their cosplay. This includes armor making, sewing,  |
| r/CosplayNSFW_ | 81,455 | 2025-06 | Welcome to cosplay NSFW! A place to share and enjoy adult cosplay content. 🔞 18+ only. |
| r/CosplayForCute | 38,905 | 2025-06 | CosplayForCute |
| r/GoonToCosplay | 14,032 | 2026-04 | A place to goon, edge, or jerk it to cosplayers. A safe space to share and discuss your shamelessly  |
| r/SpicyCosplayFullVids | 11,059 | 2025-11 | videos largos de cosplay, todo el contenido es de internet y se puede conseguir gratis sin problemas |
| r/CosplayThots | 3,163 | 2018-06 | Post 'em if you got em. |

### 주제어: `knitting` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=knitting&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/crochet | 1,951,920 | 2008-09 | This sub is for hobbyist crocheters to share their work, discuss, swap ideas, and support each other |
| r/Sims4 | 1,941,416 | 2013-05 | The unofficial subreddit for all things Sims 4! |
| r/YarnAddicts | 936,566 | 2011-10 | Are you a crocheter, dyer, knitter, spinner, weaver, or any combination there of?    Share your proj |
| r/knitting | 608,708 | 2008-06 | Warm, fuzzy, sometimes tangled. Whether you've been knitting for 5 minutes or 5 decades, you're welc |
| r/casualknitting | 126,913 | 2013-02 | Talk about knitting and your creations. Share your wins and frustrations with your projects. |
| r/craftsnark | 85,615 | 2018-04 | A little sister sub for r/blogsnark focused on craft industry snark, drama, news, and gossip; critiq |
| r/knittinghelp | 64,995 | 2022-08 | We foster a positive learning environment where anyone with any knitting ability can ask knitting qu |
| r/Kitting | 48,762 | 2014-08 | Do you like to knit things and publicly (or privately) shame your cats into wearing your beautiful p |
| r/KnitHacker | 45,904 | 2017-12 | * NOT JUST KNITTING * KnitHacker’s the place to share UNUSUAL or INNOVATIVE fiber creations – wool,  |
| r/AdvancedKnitting | 42,614 | 2022-12 | A sub for intermediate/advanced knitters to share finished objects and techniques. If you are a begi |
| r/yarntrolls | 42,083 | 2015-01 | Memes, gifs, and funnies for knitters, crocheters, spinners, dyers, and anyone else who works with y |
| r/Sockknitting | 32,997 | 2020-03 | This is a sub-reddit dedicated to everything sock knitting!  Rules: 1. Be nice to each other...don't |
| r/knittingadvice | 30,061 | 2023-10 | welcome! this is the new knitting help sub. ask all your knitting questions here, beginner or advanc |
| r/MachineKnitting | 29,155 | 2016-08 | A place to discuss and share machine knitting techniques, patterns, finished objects, and other rela |
| r/LoomKnitting | 23,956 | 2009-11 | LoomKnitting is open for business. Post your original WIP, cool new tools and patterns. No marketing |
| r/Drunkknitting | 22,458 | 2016-07 |  |
| r/knittinggonewild | 21,763 | 2013-11 | Welcome to Knitting Gone Wild. This is a place for knitters and crocheters of reddit to strut their  |
| r/knittingpatterns | 16,110 | 2022-02 | This subreddit is for people looking for cool patterns or to share their own, as well as looking for |
| r/AntifascistKnitting | 16,009 | 2025-10 | Does what it says on the tin. |
| r/GeeKnitting | 14,744 | 2011-01 |  |
| r/KnittingReddit | 13,500 | 2008-06 |  |
| r/VintageKnitting | 5,937 | 2021-08 | a space for all things vintage knitting, including vintage inspired designs |
| r/KnittingandCrochet | 4,773 | 2018-05 | Free Tutorial and Patterns Share your Finished and In Process  All related with Crochet and Knitting |
| r/KnittingUncensored | 1,033 | 2018-03 | Welcome to Knitting Uncensored! A knitting sub with out content restrictions (with in reason ofc) |
| r/KnittingPorn | 401 | 2014-12 | Dat Stitching Doe |

### 주제어: `genealogy` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=genealogy&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/UnresolvedMysteries | 4,487,703 | 2013-04 | A subreddit dedicated to the unresolved mysteries of the world.   Submissions should outline a myste |
| r/TrueCrimeDiscussion | 1,322,649 | 2015-06 | Reddit's forum for discussion of all aspects of actual crimes, the victims and their legal processes |
| r/UnsolvedMysteries | 554,102 | 2008-09 | This subreddit is about unsolved mysteries. Whenever possible, actual redditors have participated in |
| r/fireemblem | 551,256 | 2011-10 | A subreddit to discuss the Fire Emblem series of games, and associated media.   Fire Emblem is a fan |
| r/exmormon | 346,716 | 2009-06 | A forum for ex-mormons and others who have been affected by Mormonism to get support and share news, |
| r/Genealogy | 205,138 | 2008-09 | A subreddit about all things genealogy... provided it's not about living people. Read the rules and  |
| r/FireEmblemHeroes | 202,763 | 2017-01 | A subreddit dedicated to Fire Emblem Heroes, Nintendo's 3rd mobile title released on February 2nd, 2 |
| r/AncestryDNA | 166,599 | 2017-06 | A place to share your heritage, genetic ancestry, and explore the amazing family stories people have |
| r/23andme | 164,726 | 2011-03 | The official unofficial 23andMe subreddit! Talk about your genes and their possible implications!    |
| r/AcademicBiblical | 156,994 | 2013-01 | This is a forum for discussion of academic biblical studies; including historical criticism, textual |
| r/Nietzsche | 135,757 | 2009-04 | Friedrich Nietzsche (1844–1900) was a German philosopher and cultural critic who published intensive |
| r/shitpostemblem | 112,051 | 2015-03 | Come for the sheep, stay for the Genny |
| r/UsefulCharts | 57,211 | 2021-08 | A place for fans of the UsefulCharts YouTube channel to post charts that they have created. |
| r/Ancestry | 25,804 | 2011-08 | Discover your family history and start your family tree. |
| r/GeneticGenealogyNews | 6,850 | 2019-12 | A place dedicated to genetic genealogy cold cases and technology. A place to update the community an |
| r/BlackGenealogy | 3,556 | 2023-07 | This sub is a safe place for Black people and allies to share their ancestry, genealogy, heritage, a |
| r/ItalianGenealogy | 2,055 | 2023-10 | Questo gruppo riguarda la genealogia in Italia. Pubblica i dubbi, domande, difficoltà, fotografie, d |
| r/GenealogyMemes | 1,515 | 2016-12 |  |
| r/GeneticGenealogy | 784 | 2018-10 | The posts on genealogy forums and DNA forums can get cumbersome since they're often about ethnicity  |
| r/ForensicGenealogy | 724 | 2019-05 | r/ForensicGenelogy is dedicated to investigative genetic genealogy (IGG), an investigative process u |
| r/Irish_Genealogy | 653 | 2020-03 | For those interested in Irish Genealogy, either professional or amateur; to find our families, our h |
| r/GreekGenealogy | 242 | 2024-11 |  |
| r/CanadianGenealogy | 94 | 2026-01 | CanadianGenealogy is a community for researching and discussing family history connected to Canada.  |
| r/AppalachianGenealogy | 64 | 2026-06 | A community for Appalachian genealogists and genetics researchers to come together and share notes,  |
| r/GenealogyCirclejerk | 미측정 | 2019-06 | /r/Save3rdPartyApps |

### 주제어: `amateur radio` (25건)
URL: https://www.reddit.com/subreddits/search.json?q=amateur%20radio&limit=25

| 서브레딧 | 구독자 | 개설 | 설명(발췌) |
|---|---:|---|---|
| r/todayilearned | 41,563,657 | 2008-12 | You learn something new every day; what did you learn today? Submit interesting and specific facts a |
| r/space | 27,936,542 | 2008-01 | Share &amp; discuss informative content on:  * Astrophysics * Cosmology * Space Exploration * Planet |
| r/technology | 20,442,867 | 2008-01 | Subreddit dedicated to the news and discussions about the creation and use of technology and its sur |
| r/preppers | 616,291 | 2010-02 | Learning and sharing information to aid in emergency preparedness as it relates to both natural and  |
| r/Columbus | 286,376 | 2009-07 | Events, get togethers, and suggestions on what to see and do in Columbus, Ohio! |
| r/amateurradio | 218,889 | 2008-05 | Welcome to Reddit's own amateur (ham) radio club. If you are wondering what Amateur Radio is about,  |
| r/RTLSDR | 135,941 | 2012-03 | A subreddit for the low-cost software defined radio (SDR) community. While originally dedicated to t |
| r/HamRadio | 120,376 | 2009-06 | r/HamRadio is the hub for licensed ham (amateur) radio operators and newcomers interested in ham / a |
| r/shortwave | 52,225 | 2011-05 | A community dedicated to shortwave radio broadcasters, experimenters, and listeners. |
| r/amateursatellites | 36,014 | 2019-07 | A subreddit dedicated to artificial satellites that the everyday folk can interact with, but topics  |
| r/gmrs | 35,003 | 2013-08 | A Subreddit Dedicated to the (462 MHz) GMRS Radio Community. The General Mobile Radio Service (GMRS) |
| r/radio | 31,628 | 2008-04 | Discussion of the AM/FM radio industry.  Air-checks okay, No self-promotion, No "check out my songs" |
| r/antennasporn | 29,797 | 2014-08 | a subreddit dedicated to antennas of any kind |
| r/ShortwavePlus | 4,488 | 2025-02 | Radio related with focus on Shortwave Listening (2 - 30 MHz), SW Pirate Radio, and AM Broadcast Band |
| r/hamdevs | 3,437 | 2016-12 | For hams developer developing open source amateur radio projects. This sub is dedicated to open hard |
| r/Amsat | 1,037 | 2018-02 | A place to talk and share about amateur radio communication satellites and interests that can be con |
| r/ukAmateurRadio | 760 | 2015-09 | Amateur / Ham Radio topics for the United Kingdom |
| r/TrueBaofeng | 508 | 2022-02 | A place where you can discuss any type of modification for amateur radios |
| r/radioaficion | 377 | 2015-02 | Radioafición en español (castellano). |
| r/RadioAmatureOfficial | 307 | 2023-04 | Come along to explore things about others and myself. a community for Ham and Shortwave radio amateu |
| r/hamshacks | 237 | 2017-02 | Share pics of your amateur radio station here! |
| r/AmateurRadioIndia | 140 | 2022-01 |  |
| r/Queer_Amateur_Radio | 113 | 2016-05 | Queer hams here! Yep! I'm Chloe your very queer hostess with the mostess, and here we'll be doing al |
| r/AmateurRadioNordic | 81 | 2022-04 | A place to discuss amateur radio pertaining to the Nordic countries and associated regions and terri |
| r/MarylandAmateurRadio | 37 | 2026-04 | Subreddit for Maryland ham radio operators |

---

## 개별 확인 — about.json (구독자 + 동시 활성 사용자)

`https://www.reddit.com/r/<이름>/about.json` 로 개별 조회. `accounts_active` 는 **조회 시점의 순간 접속자 수**라 시간대에 따라 변동한다(측정 시각: 2026-07-31, 한 세션 내 연속 조회).
활성도 = accounts_active / subscribers (활성도 프록시).

| 서브레딧 | 구독자 | 활성(순간) | 활성도 | 개설 |
|---|---:|---:|---:|---|
| r/freelanceWriters | 198,123 | **미측정(필드 없음)** | 미측정 | 2011-01 |

### ⚠️ 활성 사용자(accounts_active) 측정 실패 — 막힘 기록

**결론: 2026-07-31 현재 Reddit 공개 응답에서 `accounts_active` / `active_user_count` 필드가 사라졌다. 비로그인 상태로는 어떤 경로로도 순간 활성 사용자 수를 얻을 수 없다.**

시도한 경로 3가지 (browser-mcp-access 에스컬레이션 사다리 전부 소진):

1. `https://www.reddit.com/r/freelanceWriters/about.json`
   → 정상 200 JSON 반환. `subscribers: 198123` 은 있으나 **`accounts_active` 키 자체가 응답에 존재하지 않음**. (차단이 아니라 필드 제거)
2. `https://old.reddit.com/r/freelanceWriters/about.json`
   → 동일. 정상 JSON, `accounts_active` 없음. www/old 양쪽 모두 동일 스키마.
3. `https://old.reddit.com/r/freelanceWriters/` 및 `https://www.reddit.com/r/freelanceWriters/` (HTML 사이드바 "N users here now" / "N online")
   → 페이지는 정상 로드되나, browsermcp 접근성 스냅샷(a11y tree)에 **사이드바 카운터가 잡히지 않음**. grep 결과 숫자+online 패턴 0건.

**차단·캡차·rate limit 아님.** navigate 는 전부 정상 200 이었고 캡차는 한 번도 뜨지 않았다.

**영향**: `accounts_active / subscribers` 활성도 프록시는 이번 조사에서 **산출 불가**. 개별 about.json 을 20개 더 열어도 얻을 수 있는 값은 `subscribers`·`created_utc` 뿐인데, 이 둘은 위 주제어 스윕(같은 세션, 같은 시각)에서 이미 전량 확보돼 있어 **중복**이다. (검증: r/freelanceWriters 는 스윕에서 198,122, 개별 about.json 에서 198,123 — 오차 1명, 사실상 동일 시점 값)

**처리**: 메인 에이전트(G3-communities)에 보고 후, "막힘으로 기록하고 Discord 파트로 진행" 결정을 받아 진행함. 임의 스킵이 아님.

**활성도가 꼭 필요할 경우의 대안(미수행)**: Reddit OAuth 앱 등록(무료 티어) 후 인증 API 호출 시 `accounts_active` 가 다시 노출될 가능성이 있음. 계정·앱 등록이 필요하므로 사용자 결정 사항.

---

## 보조: Discord 서버 규모 (browsermcp)

### disboard.org — ✅ 접근 성공 (curl 403 → browsermcp 로 뚫림)

URL: `https://disboard.org/servers` → `https://disboard.org/ko/servers` 로 자동 리다이렉트(브라우저 언어 한국어)
캡차·봇차단·로그인 벽 **없음**. 정상 렌더.

**⚠️ 데이터 해석 주의**: 목록 카드에 표시되는 숫자(예: "F1VEM 1992 3분 전")는 **총 멤버수가 아니라 온라인 멤버수로 보이며, 사이트에 라벨이 명시돼 있지 않다.** 뒤의 "N분 전"은 마지막 bump 시각이다. 총 멤버수인지 온라인 수인지 **확정 불가 → 아래 수치는 "카드 표시값(정의 미확정)"으로만 기록한다.**

한국어 목록(최근 갱신순) 실측 표시값 — 2026-07-31:

| 서버명 | 카드 표시값 | 주 태그 |
|---|---:|---|
| F1VEM | 1,992 | 이모지, 파이브엠, 홍보, 커미션 |
| 동경 | 341 | 수다, 배너서버, 홍보 |
| [700명 달성 이벤트] 온담 OnDam | 205 | 친목, 이모지, 배너, 홍보, 연합 |
| 요정 | 191 | 이모지, 배너, 하트 |
| Arknights : Endfield(KR) | 185 | 게임, 정보공유, 명일방주 |
| Library | 164 | 게임, 친목, 애니, 수다 |
| Distagram | 149 | 게임, 친목, 수다 |
| 모여봐요 발로의숲 | 80 | fps, 게임, 친목, 내전, 발로란트 |
| 피곤하네 | 61 | 친목, 롤토체스, 공부, 내전 |
| 바이 | 58 | 롤, 친목, 마인크래프트, 수다 |
| 게임 동아리 | 47 | 게임, 친목, 내전, 새벽 |
| 마리모 | 46 | 게임, 친목, 수다, 로블록스 |
| 새싹마을 | 39 | 게임, 친목, 스팀, 종합게임 |
| 냥이카페 | 38 | 게임, 친목, 카페 |
| 桃源境 도원경 | 26 | 게임, 친목, 수다, 소통 |
| 白林里 | 23 | 역극, 생존, 성장, 아포칼립스 |
| 솜뭉치 게임단 | 19 | 롤, 오버워치, 스팀, 발로란트 |
| 젠장 덕후 네가 좋다!! | 14 | 게임, 음악, 애니, 수다, 만화 |
| 현이의 세상 | 12 | 친목, 배그, 옵치, 신생 |
| 우끼끼 | 12 | 친목, 수다, 스팀게임, 새벽 |
| 하이쿨 Ⅰ | 10 | 게임, 친목, 스팀, 좀비고 |
| 고래만큼 vlrt | 3 | 발로란트, 게임, 친목 |
| 돼지사령부 | 3 | 친목, 발로란트 |
| 놀이터 | 2 | 게임, 친목, 소통, 새벽 |

**태그별 서버 수 (한국어 인덱스, 실측)**: 친목 14K · 게임 10K · 수다 8K · 소통 5K · 발로란트 4K · 종합게임 3K · 롤 3K · 커뮤니티 3K · 음지 2K · 새벽 2K · 신생 2K · 멘헤라 1K · 스팀 1K · 로블록스 1K · 정병 1K · 대화 1K · 이모지 984 · 내전 994 · 배너 998 · 리그오브레전드 952 · 배그 923 · 히키 890 · 오버워치 854 · 마인크래프트 812 · 소규모 774 · 발로 692 · 친구 664 · 그림 555 · 배틀그라운드 553 · 우울 521 · 홍보 506 · 우결 482 · 마크 463 · 스팀게임 447 · 음악 407 · 애니 394 · 잡담 334 · 연합 332 · 노래 298 · 역극 289 · 자유 277 · 롤체 259 · 종겜 240 · 칼바람 239 · 이벤트 228 · 일상 223 · 하트 205 · 태그 202 · 디자인 201 · 공부 199 · 공부 199 · 공부/원신 188 · fps 185 · **개발 181** · 서브컬쳐 180 · 로스트아크 178 · 옵치 173 · **커미션 172** · 롤토체스 148 · 주문제작 147 · roblox 141 · 자료 140 · 봇 137 · 로아 118 · 홍보서버 110 · **작업 96** · 메이플 88 · 블루아카이브 81 · 메이플스토리 69 · 스팀배그 66 · 림버스 62 · 명조 56 · 데바데 55 · 스텔라이브 44

**해석**: 한국어 Discord 생태계는 **친목·게임 압도적 편중**. 직업/전문 카테고리는 개발 181, 커미션 172, 작업 96, 디자인 201 수준으로 **극히 얇다.** 즉 한국 시장에서 "이미 결제하는 전문가 오디언스"를 Discord 에서 찾는 것은 Reddit 대비 훨씬 어렵다는 구조적 신호.

### top.gg — ✅ 접근 성공 (curl 403 → browsermcp 로 뚫림)

URL: `https://top.gg/servers` → `https://top.gg/discord/servers` 로 리다이렉트. 캡차·봇차단 **없음**.
카드에 멤버수 아이콘 + 값이 명시돼 있음(별점과 구분됨). 2026-07-31 실측:

**Largest Discord Servers (top.gg 기준 최대 서버)**

| 서버 | 멤버수 | 태그 |
|---|---:|---|
| VALORANT (공식) | 1.84M | LFG, looking for group |
| Roblox (Unofficial) | 1.68M | Gaming, Roblox |
| Socialize | 1.34M | Anime, Chat |
| Dadscord | 1.07M | Anime, Emotes |
| Study Together 🎂 | 976K | Fun, Social |
| Anime Soul | 761K | Anime, Gaming |
| Eclipse (Blox Fruits Trading) | 744K | Bloxfruit |
| ChillZone | 732K | Fun, Gaming |
| Live Insaan | 717K | Community/Events, Fun |
| Garden Horizons Roblox | 663K | codes, Gaming |

**Top voted (투표 상위) — 규모는 훨씬 작음**

| 서버 | 멤버수 | 투표수 | 태그 |
|---|---:|---:|---|
| Crow AI | 3.37K | 8K | ai, ai automation |
| Flipsuite | 3.01K | 3.64K | Crypto, Developer |
| Wyrecraft | 1.39K | 3.28K | active community, bitcoin |
| UnoRouter | 978 | 3.04K | ai, AI Chatbot |
| 🐈🎐 lovecat | 72.6K | 2.5K | Active, Anime |
| .gg/normal | 13.6K | 1.78K | Active, Chat |
| Giga Chad's Crypto Fraternity | 33.8K | 1.32K | airdrop, airdrops |
| YellowPepe | 205 | 1.31K | Blockchain, bnb |
| ShibaCoin (SHIC) | 2.12K | 1.16K | Community, Crypto |
| jingyuan (트렌딩) | 190K | 318 | Active |
| Lily Paradise (트렌딩) | 33K | 421 | Anime |
| Hanni's Dreamland (트렌딩) | 3.24K | 122 | Anime |
| Anime Gaming Galaxy (트렌딩) | 1.64K | 183 | Anime |

**해석**: top.gg 상위권도 **게임·애니·소셜·크립토 편중**. 직업/전문 카테고리(회계·수의·부동산·요식업 등)는 상위 목록에 **전무**. Discord 는 Reddit 과 달리 "이미 결제하는 전문가 세그먼트"의 밀집도가 낮다는 신호. 예외적으로 눈에 띄는 건 AI 계열(Crow AI 3.37K, UnoRouter 978)로, **규모는 작지만 투표수가 매우 높아(3K~8K) 참여 밀도가 높다** — 규모 대비 활성도가 높은 니치.

### discadia.com — ⛔ 캡차 차단 (자가 해결 금지 규칙 적용, 미해결 상태로 보고)

URL: `https://discadia.com/servers/`
페이지 제목: **"Verify to Join Home of The Orichalcos | Discadia"**
화면 문구(원문 그대로):
- `I'm not a robot`
- `Slide to finish the puzzle`
- `Complete the verification below to continue`
- `Continue to Discord` 버튼은 **disabled** 상태

즉 목록 페이지 진입 전에 **슬라이드 퍼즐 캡차**가 걸린다. browser-mcp-access 규칙 1 및 "캡차 자가해결 금지" 규칙에 따라 **에이전트가 직접 풀지 않았고**, 우회도 시도하지 않았다. 데이터 0건.

**사용자 조치 요청 사항**: 해당 탭에서 슬라이드 퍼즐을 직접 통과시켜 주시면, 그 다음부터는 에이전트가 `snapshot` 으로 목록을 읽어 수집할 수 있다. (분업 패턴)

### discord.me — ⛔ 폐기 (도메인 변경)

사전 조사에서 확인된 대로 도메인이 디시인사이드로 바뀌어 Discord 서버 목록 사이트로서 **무효**. 재시도하지 않음.

---

## Discord 파트 요약

| 사이트 | curl | browsermcp | 결과 |
|---|---|---|---|
| disboard.org | 403 | ✅ 성공 | 서버 24개 + 태그별 서버 수 74종 수집 |
| top.gg | 403 | ✅ 성공 | 최대 서버 10개 + 투표상위/트렌딩 13개 수집 |
| discadia.com | JS 챌린지 | ⛔ 캡차(슬라이드 퍼즐) | 0건, 사용자 조치 대기 |
| discord.me | 도메인 변경 | — | 폐기 |

**핵심**: curl 로 403 이던 disboard·top.gg 가 **browsermcp 로는 그냥 열렸다.** "차단"은 사이트 차원이 아니라 자동화 HTTP 클라이언트 차단이었다.

---

## 전체 요약 (2026-07-31 실측)

### 수집량
- 주제어 **50개 전량** 수행 (임의 축소 없음). 각 주제어당 `subreddits/search.json?q=...&limit=25` 1회.
- 검색 결과 레코드 **1,229건**, 중복 제거 후 **고유 서브레딧 1,091개**.
- Discord: disboard 24개 서버 + 태그 74종, top.gg 23개 서버.

### 규모 분포 (고유 1,091개 기준)

| 구간 | 개수 | 비중 |
|---|---:|---:|
| 1,000명 미만 | 228 | 20.9% |
| 1,000 ~ 10,000 | 150 | 13.7% |
| 10,000 ~ 50,000 | 179 | 16.4% |
| 50,000 ~ 200,000 | 204 | 18.7% |
| 200,000 ~ 1,000,000 | 187 | 17.1% |
| 1,000,000 이상 | 143 | 13.1% |

**중간 규모(1,000~200,000) = 533개(48.9%)** — 기회 후보 풀이 절반에 가깝다.

### 신생 커뮤니티
- 2024년 이후 개설: **116개** (전체의 10.6%)
- 그중 구독자 1,000명 이상으로 성장: **41개** — 즉 최근 2년 내 새로 생겨 실제로 사람이 모인 니치가 41개 존재한다.

### 방법론 상 주의사항 (진실성)
- 모든 숫자는 browsermcp 로 조회한 Reddit JSON 원본에서 파싱한 **실측값**. 추정·보간 없음.
- 파서에 "응답 Page URL 이 reddit.com + 해당 주제어를 포함해야만 기록" 검증 가드를 넣었다. 팀 내 다른 에이전트와 브라우저 탭을 공유해 **탭 오염이 2회 발생**(band.us, cafe24 페이지가 돌아옴)했으나, 가드가 걸러내 오염 데이터는 기록되지 않았고 해당 주제어는 재조회했다.
- 구독자 수는 조회 시점 값. 검색 API 값과 개별 about.json 값의 오차는 1명 수준(r/freelanceWriters 198,122 vs 198,123)으로 무시 가능.
- **활성 사용자(accounts_active)는 측정 불가** — 위 "활성 사용자 측정 실패" 절 참조.
- 검색 결과에는 주제어와 무관한 대형 서브레딧(r/AskReddit, r/pics 등)이 섞여 들어온다. Reddit 검색 랭킹 특성이며, 필터링하지 않고 **원본 그대로** 기록했다(임의 취사선택 방지).
