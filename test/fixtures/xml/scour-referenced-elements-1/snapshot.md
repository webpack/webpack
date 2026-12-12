## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] open[96,102|97,101] text[102,105] attr[112,114|116,122|115,116|122,123]" open[105,124|106,111] text[124,129] close[129,137|131,136] text[137,140] attr[146,148|150,152|149,150|152,153]' open[140,156|141,145|154,155]/ text[156,159] attr[175,177|179,196|178,179|196,197]" open[159,198|160,174] text[198,203] attr[209,215|217,220|216,217|220,221]" attr[222,232|234,238|233,234|238,239]" attr[240,242|244,252|243,244|252,253]" open[203,255|204,208|253,254]/ text[255,258] close[258,275|260,274] text[275,276] close[276,283|278,282] text[283,284] attr[290,292|294,296|293,294|296,297]' attr[298,302|304,327|303,304|327,328]" open[284,331|285,289|329,330]/ text[331,332] close[332,338|334,337] text[338,339] end=339
```

## parses: tree

```
Document[0,339]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,338] name="svg" name[56,59] content[95,332] startTag[55,95] endTag[332,338]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,283] name="defs" name[97,101] content[102,276] startTag[96,102] endTag[276,283]
      childNodes[0]: Text[102,105] value="\n  "
      childNodes[1]: Element[105,137] name="title" name[106,111] content[124,129] startTag[105,124] endTag[129,137]
        attributes: Attribute[112,123] name="id" value="title1" name[112,114] value[116,122]
        childNodes: Text[124,129] value="Fooey"
      childNodes[2]: Text[137,140] value="\n  "
      childNodes[3]: Element[140,156] name="rect" selfClosing name[141,145] content[156,156] startTag[140,156]
        attributes: Attribute[146,153] name="id" value="r1" name[146,148] value[150,152]
      childNodes[4]: Text[156,159] value="\n  "
      childNodes[5]: Element[159,275] name="linearGradient" name[160,174] content[198,258] startTag[159,198] endTag[258,275]
        attributes: Attribute[175,197] name="id" value="Polka_Dot_Pattern" name[175,177] value[179,196]
        childNodes[0]: Text[198,203] value="\n    "
        childNodes[1]: Element[203,255] name="stop" selfClosing name[204,208] content[255,255] startTag[203,255]
          attributes[0]: Attribute[209,221] name="offset" value="0.5" name[209,215] value[217,220]
          attributes[1]: Attribute[222,239] name="stop-color" value="blue" name[222,232] value[234,238]
          attributes[2]: Attribute[240,253] name="id" value="stop1234" name[240,242] value[244,252]
        childNodes[2]: Text[255,258] value="\n  "
      childNodes[6]: Text[275,276] value="\n"
    childNodes[2]: Text[283,284] value="\n"
    childNodes[3]: Element[284,331] name="rect" selfClosing name[285,289] content[331,331] startTag[284,331]
      attributes[0]: Attribute[290,297] name="id" value="r2" name[290,292] value[294,296]
      attributes[1]: Attribute[298,328] name="fill" value="url(#Polka_Dot_Pattern)" name[298,302] value[304,327]
    childNodes[4]: Text[331,332] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <title id="title1">Fooey</title>
  <rect id='r1'/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id='r2' fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <title id="title1">Fooey</title>
  <rect id="r1"/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id="r2" fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><title id="title1">Fooey</title><rect id="r1"/><linearGradient id="Polka_Dot_Pattern"><stop id="stop1234" offset=".5" stop-color="blue"/></linearGradient></defs><rect id="r2" fill="url(#Polka_Dot_Pattern)"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <title id="title1">Fooey</title>
  <rect id="r1"/>
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id="r2" fill="url(#Polka_Dot_Pattern)"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<defs>
  <title id="title1">Fooey</title>
  <rect id='r1' />
  <linearGradient id="Polka_Dot_Pattern">
    <stop offset="0.5" stop-color="blue" id="stop1234"/>
  </linearGradient>
</defs>
<rect id='r2' fill="url(#Polka_Dot_Pattern)" />
</svg>

```
