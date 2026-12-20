## tokenizes: tokens

```
enter:html-flow[0,5] exit:html-flow[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,158] enter:chunk-text[6,157] enter:data[6,157] exit:data[6,157] exit:chunk-text[6,157] exit:paragraph[6,158] enter:line-ending-blank[158,159] exit:line-ending-blank[158,159] enter:paragraph[159,291] enter:chunk-text[159,290] enter:data[159,202] exit:data[159,202] enter:code-text[202,210] enter:code-text-sequence[202,203] exit:code-text-sequence[202,203] enter:code-text-data[203,209] exit:code-text-data[203,209] enter:code-text-sequence[209,210] exit:code-text-sequence[209,210] exit:code-text[202,210] enter:data[210,247] exit:data[210,247] enter:code-text[247,254] enter:code-text-sequence[247,248] exit:code-text-sequence[247,248] enter:code-text-data[248,253] exit:code-text-data[248,253] enter:code-text-sequence[253,254] exit:code-text-sequence[253,254] exit:code-text[247,254] enter:data[254,290] exit:data[254,290] exit:chunk-text[159,290] exit:paragraph[159,291] enter:line-ending-blank[291,292] exit:line-ending-blank[291,292] enter:paragraph[292,695] enter:chunk-text[292,694] enter:data[292,694] exit:data[292,694] exit:chunk-text[292,694] exit:paragraph[292,695] enter:line-ending-blank[695,696] exit:line-ending-blank[695,696] enter:paragraph[696,700] enter:chunk-text[696,699] enter:data[696,699] exit:data[696,699] exit:chunk-text[696,699] exit:paragraph[696,700] enter:line-ending-blank[700,701] exit:line-ending-blank[700,701] enter:paragraph[701,779] enter:chunk-text[701,778] enter:html-text[701,707] exit:html-text[701,707] enter:data[707,711] exit:data[707,711] enter:link[711,766] enter:label-link[711,723] enter:label-marker[711,712] exit:label-marker[711,712] enter:label-text[712,722] enter:chunk-text[712,722] enter:data[712,722] exit:data[712,722] exit:chunk-text[712,722] exit:label-text[712,722] enter:label-marker[722,723] exit:label-marker[722,723] exit:label-link[711,723] enter:resource[723,766] enter:resource-destination[725,764] exit:resource-destination[725,764] exit:resource[723,766] exit:link[711,766] enter:data[766,771] exit:data[766,771] enter:html-text[771,778] exit:html-text[771,778] exit:chunk-text[701,778] exit:paragraph[701,779] enter:line-ending-blank[779,780] exit:line-ending-blank[779,780] enter:html-flow[780,856] exit:html-flow[780,856] enter:line-ending-blank[856,857] exit:line-ending-blank[856,857] enter:paragraph[857,953] enter:chunk-text[857,952] enter:html-text[857,872] exit:html-text[857,872] enter:data[872,876] exit:data[872,876] enter:link[876,931] enter:label-link[876,888] enter:label-marker[876,877] exit:label-marker[876,877] enter:label-text[877,887] enter:chunk-text[877,887] enter:data[877,887] exit:data[877,887] exit:chunk-text[877,887] exit:label-text[877,887] enter:label-marker[887,888] exit:label-marker[887,888] exit:label-link[876,888] enter:resource[888,931] enter:resource-destination[890,929] exit:resource-destination[890,929] exit:resource[888,931] exit:link[876,931] enter:data[931,936] exit:data[931,936] enter:html-text[936,952] exit:html-text[936,952] exit:chunk-text[857,952] exit:paragraph[857,953] end=953
```

## parses: tree

```
Root[0,953]
  children[0]: Html[0,700] value="<!--\n\nThe folling takes from https://github.com/vega/vega-lite/blob/91845a3bca89f9e8bd6ae847bc1b3f31cc85e919/site/docs/transform/aggregate.md?plain=1#L55-L56\n\nAccording to commonmark the content inside `<span>` should be parsed as a link, but the `<div>` one should parsed as a whole \"html\"\n\nhttps://spec.commonmark.org/dingus/?text=%3Cspan%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fspan%3E%0A%0A%3Cdiv%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fdiv%3E%0A%0A%3Cno-a-html-tag%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fno-a-html-tag%3E\n\n-->\n"
  children[1]: Paragraph[701,779]
    children[0]: Html[701,707] value="<span>"
    children[1]: Text[707,711] value="... "
    children[2]: Link[711,766] url[725,764]
      children: Text[712,722] value="dimensions"
    children[3]: Text[766,771] value=" ... "
    children[4]: Html[771,778] value="</span>"
  children[2]: Html[780,856] value="<div>... [dimensions](<https://en.wikipedia.org/wiki/Dimension>) ... </div>\n"
  children[3]: Paragraph[857,953]
    children[0]: Html[857,872] value="<no-a-html-tag>"
    children[1]: Text[872,876] value="... "
    children[2]: Link[876,931] url[890,929]
      children: Text[877,887] value="dimensions"
    children[3]: Text[931,936] value=" ... "
    children[4]: Html[936,952] value="</no-a-html-tag>"
```

## prints {"mode":"beautify"}: code

```
<!--

The folling takes from https://github.com/vega/vega-lite/blob/91845a3bca89f9e8bd6ae847bc1b3f31cc85e919/site/docs/transform/aggregate.md?plain=1#L55-L56

According to commonmark the content inside `<span>` should be parsed as a link, but the `<div>` one should parsed as a whole "html"

https://spec.commonmark.org/dingus/?text=%3Cspan%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fspan%3E%0A%0A%3Cdiv%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fdiv%3E%0A%0A%3Cno-a-html-tag%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fno-a-html-tag%3E

-->

<span>... [dimensions](https://en.wikipedia.org/wiki/Dimension) ... </span>

<div>... [dimensions](<https://en.wikipedia.org/wiki/Dimension>) ... </div>

<no-a-html-tag>... [dimensions](https://en.wikipedia.org/wiki/Dimension) ... </no-a-html-tag>

```

## prints {"mode":"copy"}: code

```
<!--

The folling takes from https://github.com/vega/vega-lite/blob/91845a3bca89f9e8bd6ae847bc1b3f31cc85e919/site/docs/transform/aggregate.md?plain=1#L55-L56

According to commonmark the content inside `<span>` should be parsed as a link, but the `<div>` one should parsed as a whole "html"

https://spec.commonmark.org/dingus/?text=%3Cspan%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fspan%3E%0A%0A%3Cdiv%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fdiv%3E%0A%0A%3Cno-a-html-tag%3E...%20%5Bdimensions%5D(%3Chttps%3A%2F%2Fen.wikipedia.org%2Fwiki%2FDimension%3E)%20...%20%3C%2Fno-a-html-tag%3E

-->

<span>... [dimensions](<https://en.wikipedia.org/wiki/Dimension>) ... </span>

<div>... [dimensions](<https://en.wikipedia.org/wiki/Dimension>) ... </div>

<no-a-html-tag>... [dimensions](<https://en.wikipedia.org/wiki/Dimension>) ... </no-a-html-tag>

```
