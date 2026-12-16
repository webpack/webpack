## tokenizes: tokens

```
attr[5,10|12,40|11,12|40,41]" open[0,42|1,4] text[42,45] attr[50,55|57,67|56,57|67,68]" open[45,69|46,49] text[69,74] attr[78,83|85,118|84,85|118,119]" open[74,120|75,77] text[120,127] attr[138,143|145,251|144,145|251,252]" attr[261,269|271,272|270,271|272,273]" attr[282,295|297,301|296,297|301,302]" attr[311,324|326,341|325,326|341,342]" attr[351,359|361,365|360,361|365,366]" attr[375,377|379,392|378,379|392,393]" attr[402,416|418,436|417,418|436,437]" attr[446,462|464,484|463,464|484,485]" attr[494,500|502,508|501,502|508,509]" attr[518,522|524,527|523,524|527,528]" attr[537,541|543,626|542,543|626,627]" attr[636,639|641,649|640,641|649,650]" open[127,660|128,129] text[660,663] close[663,674|665,666] text[674,679] close[679,684|681,683] text[684,687] close[687,693|689,692] text[693,694] close[694,700|696,699] text[700,701] end=701
```

## parses: tree

```
Document[0,701]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,700] name="div" name[1,4] content[42,694] startTag[0,42] endTag[694,700]
        attributes: Attribute[5,41] name="class" value="news__header widget__content" name[5,10] value[12,40]
        childNodes[0]: Text[42,45] value="\n  "
        childNodes[1]: Element[45,693] name="div" name[46,49] content[69,687] startTag[45,69] endTag[687,693]
          attributes: Attribute[50,68] name="class" value="news__tabs" name[50,55] value[57,67]
          childNodes[0]: Text[69,74] value="\n    "
          childNodes[1]: Element[74,684] name="h1" name[75,77] content[120,679] startTag[74,120] endTag[679,684]
            attributes: Attribute[78,119] name="class" value="news__tab-wrapper news__head-item" name[78,83] value[85,118]
            childNodes[0]: Text[120,127] value="\n      "
            childNodes[1]: Element[127,674] name="a" name[128,129] content[660,663] startTag[127,660] endTag[663,674]
              attributes[0]: Attribute[138,252] name="class" value="home-link home-link_blue_yes news__tab news__tab_selected_yes mix-tabber__tab mix-tabber__tab_selected_yes" name[138,143] value[145,251]
              attributes[1]: Attribute[261,273] name="tabindex" value="0" name[261,269] value[271,272]
              attributes[2]: Attribute[282,302] name="aria-selected" value="true" name[282,295] value[297,301]
              attributes[3]: Attribute[311,342] name="aria-controls" value="news_panel_news" name[311,324] value[326,341]
              attributes[4]: Attribute[351,366] name="data-key" value="news" name[351,359] value[361,365]
              attributes[5]: Attribute[375,393] name="id" value="news_tab_news" name[375,377] value[379,392]
              attributes[6]: Attribute[402,437] name="data-stat-link" value="news.tab.link.news" name[402,416] value[418,436]
              attributes[7]: Attribute[446,485] name="data-stat-select" value="news.tab.select.news" name[446,462] value[464,484]
              attributes[8]: Attribute[494,509] name="target" value="_blank" name[494,500] value[502,508]
              attributes[9]: Attribute[518,528] name="role" value="tab" name[518,522] value[524,527]
              attributes[10]: Attribute[537,627] name="href" value="https://yandex.ru/news?msid=1581089780.29024.161826.172442&mlid=1581088893.glob_225" name[537,541] value[543,626]
              attributes[11]: Attribute[636,650] name="rel" value="noopener" name[636,639] value[641,649]
              childNodes: Text[660,663] value="..."
            childNodes[2]: Text[674,679] value="\n    "
          childNodes[2]: Text[684,687] value="\n  "
        childNodes[2]: Text[693,694] value="\n"
      childNodes[1]: Text[700,701] value="\n"
```

## parses: errors

```
warning[0,42]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div class="news__header widget__content">
  <div class="news__tabs">
    <h1 class="news__tab-wrapper news__head-item">
      <a
        class="home-link home-link_blue_yes news__tab news__tab_selected_yes mix-tabber__tab mix-tabber__tab_selected_yes"
        tabindex="0"
        aria-selected="true"
        aria-controls="news_panel_news"
        data-key="news"
        id="news_tab_news"
        data-stat-link="news.tab.link.news"
        data-stat-select="news.tab.select.news"
        target="_blank"
        role="tab"
        href="https://yandex.ru/news?msid=1581089780.29024.161826.172442&mlid=1581088893.glob_225"
        rel="noopener"
        >...</a
      >
    </h1>
  </div>
</div>

```

## prints {"mode":"minify"}: code

```
<div class="news__header widget__content">
  <div class=news__tabs>
    <h1 class="news__tab-wrapper news__head-item">
      <a class="home-link home-link_blue_yes news__tab news__tab_selected_yes mix-tabber__tab mix-tabber__tab_selected_yes" tabindex=0 aria-selected=true aria-controls=news_panel_news data-key=news id=news_tab_news data-stat-link=news.tab.link.news data-stat-select=news.tab.select.news target=_blank role=tab href="https://yandex.ru/news?msid=1581089780.29024.161826.172442&mlid=1581088893.glob_225" rel=noopener>...</a>
    </h1>
  </div>
</div>

```

## prints {"mode":"copy"}: code

```
<div class="news__header widget__content">
  <div class="news__tabs">
    <h1 class="news__tab-wrapper news__head-item">
      <a
        class="home-link home-link_blue_yes news__tab news__tab_selected_yes mix-tabber__tab mix-tabber__tab_selected_yes"
        tabindex="0"
        aria-selected="true"
        aria-controls="news_panel_news"
        data-key="news"
        id="news_tab_news"
        data-stat-link="news.tab.link.news"
        data-stat-select="news.tab.select.news"
        target="_blank"
        role="tab"
        href="https://yandex.ru/news?msid=1581089780.29024.161826.172442&mlid=1581088893.glob_225"
        rel="noopener"
        >...</a
      >
    </h1>
  </div>
</div>

```
