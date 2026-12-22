## tokenizes: tokens

```
enter:html-flow[0,78] exit:html-flow[0,78] enter:line-ending-blank[78,79] exit:line-ending-blank[78,79] enter:paragraph[79,139] enter:chunk-text[79,138] enter:data[79,95] exit:data[79,95] enter:link[95,137] enter:label-link[95,116] enter:label-marker[95,96] exit:label-marker[95,96] enter:label-text[96,115] enter:chunk-text[96,115] enter:data[96,115] exit:data[96,115] exit:chunk-text[96,115] exit:label-text[96,115] enter:label-marker[115,116] exit:label-marker[115,116] exit:label-link[95,116] enter:resource[116,137] enter:resource-destination[117,136] exit:resource-destination[117,136] exit:resource[116,137] exit:link[95,137] enter:data[137,138] exit:data[137,138] exit:chunk-text[79,138] exit:paragraph[79,139] enter:line-ending-blank[139,140] exit:line-ending-blank[139,140] enter:paragraph[140,211] enter:chunk-text[140,210] enter:data[140,156] exit:data[140,156] enter:html-text[156,186] exit:html-text[156,186] enter:data[186,205] exit:data[186,205] enter:html-text[205,209] exit:html-text[205,209] enter:data[209,210] exit:data[209,210] exit:chunk-text[140,210] exit:paragraph[140,211] enter:line-ending-blank[211,212] exit:line-ending-blank[211,212] enter:paragraph[212,287] enter:chunk-text[212,286] enter:data[212,228] exit:data[212,228] enter:html-text[228,258] exit:html-text[228,258] enter:strong[258,281] enter:attention-sequence[258,260] exit:attention-sequence[258,260] enter:chunk-text[260,279] enter:data[260,279] exit:data[260,279] exit:chunk-text[260,279] enter:attention-sequence[279,281] exit:attention-sequence[279,281] exit:strong[258,281] enter:html-text[281,285] exit:html-text[281,285] enter:data[285,286] exit:data[285,286] exit:chunk-text[212,286] exit:paragraph[212,287] enter:line-ending-blank[287,288] exit:line-ending-blank[287,288] enter:paragraph[288,361] enter:chunk-text[288,360] enter:data[288,304] exit:data[288,304] enter:html-text[304,334] exit:html-text[304,334] enter:emphasis[334,355] enter:attention-sequence[334,335] exit:attention-sequence[334,335] enter:chunk-text[335,354] enter:data[335,354] exit:data[335,354] exit:chunk-text[335,354] enter:attention-sequence[354,355] exit:attention-sequence[354,355] exit:emphasis[334,355] enter:html-text[355,359] exit:html-text[355,359] enter:data[359,360] exit:data[359,360] exit:chunk-text[288,360] exit:paragraph[288,361] enter:line-ending-blank[361,362] exit:line-ending-blank[361,362] enter:paragraph[362,437] enter:chunk-text[362,436] enter:data[362,378] exit:data[362,378] enter:html-text[378,408] exit:html-text[378,408] enter:data[408,431] exit:data[408,431] enter:html-text[431,435] exit:html-text[431,435] enter:data[435,436] exit:data[435,436] exit:chunk-text[362,436] exit:paragraph[362,437] enter:line-ending-blank[437,438] exit:line-ending-blank[437,438] enter:paragraph[438,477] enter:chunk-text[438,476] enter:data[438,454] exit:data[438,454] enter:data[454,476] exit:data[454,476] exit:chunk-text[438,476] exit:paragraph[438,477] enter:line-ending-blank[477,478] exit:line-ending-blank[477,478] enter:paragraph[478,519] enter:chunk-text[478,518] enter:data[478,494] exit:data[478,494] enter:data[494,515] exit:data[494,515] enter:data[515,518] exit:data[515,518] exit:chunk-text[478,518] exit:paragraph[478,519] enter:line-ending-blank[519,520] exit:line-ending-blank[519,520] enter:paragraph[520,563] enter:chunk-text[520,562] enter:data[520,562] exit:data[520,562] exit:chunk-text[520,562] exit:paragraph[520,563] end=563
```

## parses: tree

```
Root[0,563]
  children[0]: Html[0,78] value="<p>Already linked: <a href=\"http://example.com/\">http://example.com/</a>.</p>\n"
  children[1]: Paragraph[79,139]
    children[0]: Text[79,95] value="Already linked: "
    children[1]: Link[95,137] url[117,136]
      children: Text[96,115] value="http://example.com/"
    children[2]: Text[137,138] value="."
  children[2]: Paragraph[140,211]
    children[0]: Text[140,156] value="Already linked: "
    children[1]: Html[156,186] value="<a href=\"http://example.com/\">"
    children[2]: Text[186,205] value="http://example.com/"
    children[3]: Html[205,209] value="</a>"
    children[4]: Text[209,210] value="."
  children[3]: Paragraph[212,287]
    children[0]: Text[212,228] value="Already linked: "
    children[1]: Html[228,258] value="<a href=\"http://example.com/\">"
    children[2]: Strong[258,281]
      children: Text[260,279] value="http://example.com/"
    children[3]: Html[281,285] value="</a>"
    children[4]: Text[285,286] value="."
  children[4]: Paragraph[288,361]
    children[0]: Text[288,304] value="Already linked: "
    children[1]: Html[304,334] value="<a href=\"http://example.com/\">"
    children[2]: Emphasis[334,355]
      children: Text[335,354] value="http://example.com/"
    children[3]: Html[355,359] value="</a>"
    children[4]: Text[359,360] value="."
  children[5]: Paragraph[362,437]
    children[0]: Text[362,378] value="Already linked: "
    children[1]: Html[378,408] value="<a href=\"http://example.com/\">"
    children[2]: Text[408,431] value="~~http://example.com/~~"
    children[3]: Html[431,435] value="</a>"
    children[4]: Text[435,436] value="."
  children[6]: Paragraph[438,477]
    children[0]: Text[438,454] value="Already linked: "
    children[1]: LinkReference[454,475] name="http://example.com/" value="http://example.com/"
      children: Text[455,474] value="http://example.com/"
    children[2]: Text[475,476] value="."
  children[7]: Paragraph[478,519]
    children[0]: Text[478,494] value="Already linked: "
    children[1]: LinkReference[494,517] name="http://example.com/" value="http://example.com/"
      children: Text[495,514] value="http://example.com/"
    children[2]: Text[517,518] value="."
  children[8]: Definition[520,563] name="http://example.com/" value="http://example.com/" url[543,562]
```

## prints {"mode":"beautify"}: code

```
<p>Already linked: <a href="http://example.com/">http://example.com/</a>.</p>

Already linked: [http://example.com/](http://example.com/).

Already linked: <a href="http://example.com/">http://example.com/</a>.

Already linked: <a href="http://example.com/">**http://example.com/**</a>.

Already linked: <a href="http://example.com/">*http://example.com/*</a>.

Already linked: <a href="http://example.com/">~~http://example.com/~~</a>.

Already linked: [http://example.com/].

Already linked: [http://example.com/][].

[http://example.com/]: http://example.com/

```
