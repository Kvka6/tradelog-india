import { NextResponse } from "next/server";
import Parser from "rss-parser";

const parser = new Parser({
  customFields: { item: ["media:content", "media:thumbnail", "enclosure"] },
});

const FEEDS = [
  { source: "Economic Times",   url: "https://economictimes.indiatimes.com/markets/rss.cms",          category: "Markets"  },
  { source: "MoneyControl",     url: "https://www.moneycontrol.com/rss/MCtopnews.xml",                category: "Top News" },
  { source: "Business Standard",url: "https://www.business-standard.com/rss/markets-106.rss",         category: "Markets"  },
  { source: "LiveMint",         url: "https://www.livemint.com/rss/markets",                          category: "Markets"  },
  { source: "NDTV Profit",      url: "https://feeds.feedburner.com/ndtvprofit-latest",                category: "Top News" },
];

export async function GET() {
  const allItems: object[] = [];

  await Promise.allSettled(
    FEEDS.map(async (feed) => {
      try {
        const parsed = await parser.parseURL(feed.url);
        const items = (parsed.items ?? []).slice(0, 8).map((item) => ({
          title: item.title ?? "",
          link: item.link ?? "",
          summary: item.contentSnippet?.slice(0, 200) ?? item.content?.slice(0, 200) ?? "",
          pubDate: item.pubDate ?? item.isoDate ?? "",
          source: feed.source,
          category: feed.category,
        }));
        allItems.push(...items);
      } catch {
        // feed failed silently
      }
    })
  );

  // sort by date, newest first
  allItems.sort((a: any, b: any) =>
    new Date(b.pubDate || 0).getTime() - new Date(a.pubDate || 0).getTime()
  );

  return NextResponse.json(allItems.slice(0, 50));
}
