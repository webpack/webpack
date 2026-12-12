## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" open[55,138|56,59] text[138,139] open[139,145|140,144] text[145,148] attr[164,166|168,181|167,168|181,182]" attr[183,185|187,188|186,187|188,189]" attr[190,192|194,195|193,194|195,196]" attr[197,199|201,202|200,201|202,203]" attr[204,206|208,209|207,208|209,210]" attr[211,224|226,240|225,226|240,241]" open[148,242|149,163] text[242,247] attr[253,259|261,262|260,261|262,263]" attr[264,274|276,280|275,276|280,281]" open[247,284|248,252|282,283]/ text[284,289] attr[295,301|303,304|302,303|304,305]" attr[306,316|318,324|317,318|324,325]" open[289,328|290,294|326,327]/ text[328,331] close[331,348|333,347] text[348,351] attr[367,369|371,384|370,371|384,385]" attr[386,388|390,391|389,390|391,392]" attr[393,395|397,398|396,397|398,399]" attr[400,402|404,405|403,404|405,406]" attr[407,409|411,412|410,411|412,413]" attr[414,427|429,443|428,429|443,444]" open[351,445|352,366] text[445,450] attr[456,462|464,465|463,464|465,466]" attr[467,477|479,483|478,479|483,484]" open[450,487|451,455|485,486]/ text[487,492] attr[498,504|506,507|505,506|507,508]" attr[509,519|521,527|520,521|527,528]" open[492,531|493,497|529,530]/ text[531,534] close[534,551|536,550] text[551,552] close[552,559|554,558] text[559,560] attr[566,571|573,598|572,573|598,599]" attr[600,605|607,610|606,607|610,611]" attr[612,618|620,623|619,620|623,624]" open[560,626|561,565|624,625]/ text[626,627] attr[633,638|640,665|639,640|665,666]" attr[667,672|674,677|673,674|677,678]" attr[679,685|687,690|686,687|690,691]" attr[692,693|695,698|694,695|698,699]" open[627,701|628,632|699,700]/ text[701,702] attr[708,713|715,745|714,715|745,746]" attr[747,752|754,757|753,754|757,758]" attr[759,765|767,770|766,767|770,771]" attr[772,773|775,778|774,775|778,779]" open[702,781|703,707|779,780]/ text[781,782] close[782,788|784,787] end=788
```

## parses: tree

```
Document[0,788]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,788] name="svg" name[56,59] content[138,782] startTag[55,138] endTag[782,788]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    childNodes[0]: Text[138,139] value="\n"
    childNodes[1]: Element[139,559] name="defs" name[140,144] content[145,552] startTag[139,145] endTag[552,559]
      childNodes[0]: Text[145,148] value="\n  "
      childNodes[1]: Element[148,348] name="linearGradient" name[149,163] content[242,331] startTag[148,242] endTag[331,348]
        attributes[0]: Attribute[164,182] name="id" value="duplicate-one" name[164,166] value[168,181]
        attributes[1]: Attribute[183,189] name="x1" value="0" name[183,185] value[187,188]
        attributes[2]: Attribute[190,196] name="y1" value="0" name[190,192] value[194,195]
        attributes[3]: Attribute[197,203] name="x2" value="1" name[197,199] value[201,202]
        attributes[4]: Attribute[204,210] name="y2" value="0" name[204,206] value[208,209]
        attributes[5]: Attribute[211,241] name="gradientUnits" value="userSpaceOnUse" name[211,224] value[226,240]
        childNodes[0]: Text[242,247] value="\n    "
        childNodes[1]: Element[247,284] name="stop" selfClosing name[248,252] content[284,284] startTag[247,284]
          attributes[0]: Attribute[253,263] name="offset" value="0" name[253,259] value[261,262]
          attributes[1]: Attribute[264,281] name="stop-color" value="blue" name[264,274] value[276,280]
        childNodes[2]: Text[284,289] value="\n    "
        childNodes[3]: Element[289,328] name="stop" selfClosing name[290,294] content[328,328] startTag[289,328]
          attributes[0]: Attribute[295,305] name="offset" value="1" name[295,301] value[303,304]
          attributes[1]: Attribute[306,325] name="stop-color" value="yellow" name[306,316] value[318,324]
        childNodes[4]: Text[328,331] value="\n  "
      childNodes[2]: Text[348,351] value="\n  "
      childNodes[3]: Element[351,551] name="linearGradient" name[352,366] content[445,534] startTag[351,445] endTag[534,551]
        attributes[0]: Attribute[367,385] name="id" value="duplicate-two" name[367,369] value[371,384]
        attributes[1]: Attribute[386,392] name="x1" value="0" name[386,388] value[390,391]
        attributes[2]: Attribute[393,399] name="y1" value="0" name[393,395] value[397,398]
        attributes[3]: Attribute[400,406] name="x2" value="1" name[400,402] value[404,405]
        attributes[4]: Attribute[407,413] name="y2" value="0" name[407,409] value[411,412]
        attributes[5]: Attribute[414,444] name="gradientUnits" value="userSpaceOnUse" name[414,427] value[429,443]
        childNodes[0]: Text[445,450] value="\n    "
        childNodes[1]: Element[450,487] name="stop" selfClosing name[451,455] content[487,487] startTag[450,487]
          attributes[0]: Attribute[456,466] name="offset" value="0" name[456,462] value[464,465]
          attributes[1]: Attribute[467,484] name="stop-color" value="blue" name[467,477] value[479,483]
        childNodes[2]: Text[487,492] value="\n    "
        childNodes[3]: Element[492,531] name="stop" selfClosing name[493,497] content[531,531] startTag[492,531]
          attributes[0]: Attribute[498,508] name="offset" value="1" name[498,504] value[506,507]
          attributes[1]: Attribute[509,528] name="stop-color" value="yellow" name[509,519] value[521,527]
        childNodes[4]: Text[531,534] value="\n  "
      childNodes[4]: Text[551,552] value="\n"
    childNodes[2]: Text[559,560] value="\n"
    childNodes[3]: Element[560,626] name="rect" selfClosing name[561,565] content[626,626] startTag[560,626]
      attributes[0]: Attribute[566,599] name="style" value="fill: url(#duplicate-one)" name[566,571] value[573,598]
      attributes[1]: Attribute[600,611] name="width" value="200" name[600,605] value[607,610]
      attributes[2]: Attribute[612,624] name="height" value="200" name[612,618] value[620,623]
    childNodes[4]: Text[626,627] value="\n"
    childNodes[5]: Element[627,701] name="rect" selfClosing name[628,632] content[701,701] startTag[627,701]
      attributes[0]: Attribute[633,666] name="style" value="fill: url(#duplicate-two)" name[633,638] value[640,665]
      attributes[1]: Attribute[667,678] name="width" value="200" name[667,672] value[674,677]
      attributes[2]: Attribute[679,691] name="height" value="200" name[679,685] value[687,690]
      attributes[3]: Attribute[692,699] name="y" value="200" name[692,693] value[695,698]
    childNodes[6]: Text[701,702] value="\n"
    childNodes[7]: Element[702,781] name="rect" selfClosing name[703,707] content[781,781] startTag[702,781]
      attributes[0]: Attribute[708,746] name="style" value="fill: url(#duplicate-two) #fff" name[708,713] value[715,745]
      attributes[1]: Attribute[747,758] name="width" value="200" name[747,752] value[754,757]
      attributes[2]: Attribute[759,771] name="height" value="200" name[759,765] value[767,770]
      attributes[3]: Attribute[772,779] name="y" value="200" name[772,773] value[775,778]
    childNodes[8]: Text[781,782] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
>
<defs>
  <linearGradient
  id="duplicate-one" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse"
>
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <linearGradient
  id="duplicate-two" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse"
>
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
</defs>
<rect style="fill: url(#duplicate-one)" width="200" height="200"/>
<rect style="fill: url(#duplicate-two)" width="200" height="200" y="200"/>
<rect style="fill: url(#duplicate-two) #fff" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="duplicate-one" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <linearGradient id="duplicate-two" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
</defs>
<rect style="fill: url(#duplicate-one)" width="200" height="200"/>
<rect style="fill: url(#duplicate-two)" width="200" height="200" y="200"/>
<rect style="fill: url(#duplicate-two) #fff" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="duplicate-one" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
  <linearGradient id="duplicate-two" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue"/>
    <stop offset="1" stop-color="yellow"/>
  </linearGradient>
</defs>
<rect style="fill:url(#duplicate-one)" width="200" height="200"/>
<rect style="fill:url(#duplicate-two)" width="200" height="200" y="200"/>
<rect style="fill:url(#duplicate-two)#fff" width="200" height="200" y="200"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><linearGradient gradientUnits="userSpaceOnUse" id="duplicate-one" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><linearGradient gradientUnits="userSpaceOnUse" id="duplicate-two" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="blue"/><stop offset="1" stop-color="yellow"/></linearGradient><path d="M0 0h200v200H0z" fill="url(#duplicate-one)"/><path d="M0 200h200v200H0z" fill="url(#duplicate-two)"/><rect height="200" style="fill: url(#duplicate-two) #fff" width="200" y="200"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<defs>
  <linearGradient id="duplicate-one" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue" />
    <stop offset="1" stop-color="yellow" />
  </linearGradient>
  <linearGradient id="duplicate-two" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
    <stop offset="0" stop-color="blue" />
    <stop offset="1" stop-color="yellow" />
  </linearGradient>
</defs>
<rect style="fill: url(#duplicate-one)" width="200" height="200"/>
<rect style="fill: url(#duplicate-two)" width="200" height="200" y="200"/>
<rect style="fill: url(#duplicate-two) #fff" width="200" height="200" y="200"/>
</svg>
```
