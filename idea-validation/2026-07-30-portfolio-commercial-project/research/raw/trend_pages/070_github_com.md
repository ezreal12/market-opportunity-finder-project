---
번호: 70
URL: https://github.com/ssisOneTeam/Korean-Embedding-Model-Performance-Benchmark-for-Retriever
도메인: github.com
조회일: 2026-07-29
인용문서: T6
아카이브상태: 성공
---

# Korean Sentence Embedding Model Performance Benchmark for RAG System

## Core Content Summary

**Project Overview:**
This GitHub repository contains research on Korean sentence embedding models for Retrieval-Augmented Generation (RAG) systems, with focus on domain adaptation for the welfare services sector.

**Main Objectives:**
The experiment aims to examine "how much Retriever performance changes with Domain Adaptation and hyperparameter adjustments" using Korean embedding models.

**Dataset Creation:**
- Source: "2023 나에게 힘이 되는 복지서비스" (welfare services guide)
- Method: ChatGPT generated QA pairs from markdown documents
- Output: CSV files with columns for Question, Answer, and Documents
- Cost: ~$90.20 using OpenAI's gpt-4-1106-preview

**Key Findings:**
The benchmark tested 28 different embedding models. Results showed: "ko-sroberta-multitask Model이 사용할 Dataset에서 추출한 106개의 QA 기반 hitrate_test_qa으로 Retrieve 한 Hitrate가 평균적으로 가장 높음" (the ko-sroberta-multitask model achieved the highest average hit rate).

**Performance Results:**
Top-performing model achieved:
- @1: 53.333%
- @3: 71.429%
- @5: 78.095%
- @10: 84.762%
- Average: 71.905%

**Contributors:** Song Jun-ho, Choi Jae-hun, Moon Hee-sun, Kim Min-sik, Hyun Myeong-jun, and Ka Jae-jun
