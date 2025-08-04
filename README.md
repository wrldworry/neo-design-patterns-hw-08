# Домашнє завдання №8

## Патерн Observer
Реалізовано через `RenderEventPublisher`, який надсилає повідомлення підписникам:
- `RenderLoggerSubscriber` — лог повідомлень
- `SummaryCollector` — підсумкова статистика
- `PerformanceSubscriber` — підрахунок часу рендеру

## Приклад запуску
```
npx ts-node src/main.ts markdown output.md
```

## Очікуваний вивід
```
[Log] Rendered Paragraph (44 chars)
...
[Summary] Rendered 4 sections, 3 paragraphs, 2 lists
[Performance] Total render time: 5ms
```

## Додати власного підписника
Створи клас, який реалізує `RenderEventSubscriber` і підпиши через `RenderEventPublisher.subscribe(...)`.
