## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]' open[55,95|56,59] text[95,98] open[98,104|99,103] text[104,109] attr[115,117|119,124|118,119|124,125]" attr[126,137|139,143|138,139|143,144]" open[109,145|110,114] text[145,152] attr[163,174|176,186|175,176|186,187]" attr[188,199|201,205|200,201|205,206]" attr[207,217|219,225|218,219|225,226]" attr[237,249|251,255|250,251|255,256]" attr[257,267|269,272|268,269|272,273]" attr[274,282|284,287|283,284|287,288]" attr[299,305|307,310|306,307|310,311]" attr[312,319|321,324|320,321|324,325]" attr[336,346|348,349|347,348|349,350]" attr[351,363|365,368|364,365|368,369]" attr[370,381|383,386|382,383|386,387]" attr[388,395|397,400|396,397|400,401]" open[152,402|153,162] text[402,411] open[411,426|412,425] text[426,437] attr[453,457|459,474|458,459|474,475]" open[437,477|438,452|475,476]/ text[477,486] close[486,502|488,501] text[502,509] close[509,521|511,520] text[521,528] open[528,543|529,542] attr[549,550|552,570|551,552|570,571]" open[543,573|544,548|571,572]/ close[573,589|575,588] text[589,594] close[594,601|596,600] text[601,604] close[604,611|606,610] text[611,614] attr[620,621|623,626|622,623|626,627]" attr[628,629|631,634|630,631|634,635]" attr[636,641|643,691|642,643|691,692]" open[614,693|615,619] text[693,697] close[697,704|699,703] text[704,705] close[705,711|707,710] text[711,712] end=712
```

## parses: tree

```
Document[0,712]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,711] name="svg" name[56,59] content[95,705] startTag[55,95] endTag[705,711]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,98] value="\n  "
    childNodes[1]: Element[98,611] name="defs" name[99,103] content[104,604] startTag[98,104] endTag[604,611]
      childNodes[0]: Text[104,109] value="\n    "
      childNodes[1]: Element[109,601] name="font" name[110,114] content[145,594] startTag[109,145] endTag[594,601]
        attributes[0]: Attribute[115,125] name="id" value="Font1" name[115,117] value[119,124]
        attributes[1]: Attribute[126,144] name="horiz-adv-x" value="1000" name[126,137] value[139,143]
        childNodes[0]: Text[145,152] value="\n      "
        childNodes[1]: Element[152,521] name="font-face" name[153,162] content[402,509] startTag[152,402] endTag[509,521]
          attributes[0]: Attribute[163,187] name="font-family" value="Super Sans" name[163,174] value[176,186]
          attributes[1]: Attribute[188,206] name="font-weight" value="bold" name[188,199] value[201,205]
          attributes[2]: Attribute[207,226] name="font-style" value="normal" name[207,217] value[219,225]
          attributes[3]: Attribute[237,256] name="units-per-em" value="1000" name[237,249] value[251,255]
          attributes[4]: Attribute[257,273] name="cap-height" value="600" name[257,267] value[269,272]
          attributes[5]: Attribute[274,288] name="x-height" value="400" name[274,282] value[284,287]
          attributes[6]: Attribute[299,311] name="ascent" value="700" name[299,305] value[307,310]
          attributes[7]: Attribute[312,325] name="descent" value="300" name[312,319] value[321,324]
          attributes[8]: Attribute[336,350] name="alphabetic" value="0" name[336,346] value[348,349]
          attributes[9]: Attribute[351,369] name="mathematical" value="350" name[351,363] value[365,368]
          attributes[10]: Attribute[370,387] name="ideographic" value="400" name[370,381] value[383,386]
          attributes[11]: Attribute[388,401] name="hanging" value="500" name[388,395] value[397,400]
          childNodes[0]: Text[402,411] value="\n        "
          childNodes[1]: Element[411,502] name="font-face-src" name[412,425] content[426,486] startTag[411,426] endTag[486,502]
            childNodes[0]: Text[426,437] value="\n          "
            childNodes[1]: Element[437,477] name="font-face-name" selfClosing name[438,452] content[477,477] startTag[437,477]
              attributes: Attribute[453,475] name="name" value="Super Sans Bold" name[453,457] value[459,474]
            childNodes[2]: Text[477,486] value="\n        "
          childNodes[2]: Text[502,509] value="\n      "
        childNodes[2]: Text[521,528] value="\n      "
        childNodes[3]: Element[528,589] name="missing-glyph" name[529,542] content[543,573] startTag[528,543] endTag[573,589]
          childNodes: Element[543,573] name="path" selfClosing name[544,548] content[573,573] startTag[543,573]
            attributes: Attribute[549,571] name="d" value="M0,0h200v200h-200z" name[549,550] value[552,570]
        childNodes[4]: Text[589,594] value="\n    "
      childNodes[2]: Text[601,604] value="\n  "
    childNodes[2]: Text[611,614] value="\n  "
    childNodes[3]: Element[614,704] name="text" name[615,619] content[693,697] startTag[614,693] endTag[697,704]
      attributes[0]: Attribute[620,627] name="x" value="100" name[620,621] value[623,626]
      attributes[1]: Attribute[628,635] name="y" value="100" name[628,629] value[631,634]
      attributes[2]: Attribute[636,692] name="style" value="font-family: 'Super Sans', Helvetica, sans-serif" name[636,641] value[643,691]
      childNodes: Text[693,697] value="Text"
    childNodes[4]: Text[704,705] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns='http://www.w3.org/2000/svg'>
  <defs>
    <font id="Font1" horiz-adv-x="1000">
      <font-face
  font-family="Super Sans" font-weight="bold" font-style="normal"
  units-per-em="1000" cap-height="600" x-height="400" ascent="700" descent="300"
  alphabetic="0" mathematical="350" ideographic="400" hanging="500"
>
        <font-face-src>
          <font-face-name name="Super Sans Bold"/>
        </font-face-src>
      </font-face>
      <missing-glyph><path d="M0,0h200v200h-200z"/></missing-glyph>
    </font>
  </defs>
  <text x="100" y="100" style="font-family: 'Super Sans', Helvetica, sans-serif">Text</text>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <font id="Font1" horiz-adv-x="1000">
      <font-face font-family="Super Sans" font-weight="bold" font-style="normal" units-per-em="1000" cap-height="600" x-height="400" ascent="700" descent="300" alphabetic="0" mathematical="350" ideographic="400" hanging="500">
        <font-face-src>
          <font-face-name name="Super Sans Bold"/>
        </font-face-src>
      </font-face>
      <missing-glyph><path d="M0,0h200v200h-200z"/></missing-glyph>
    </font>
  </defs>
  <text x="100" y="100" style="font-family: 'Super Sans', Helvetica, sans-serif">Text</text>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <defs>
    <font id="Font1" horiz-adv-x="1000">
      <font-face font-family="Super Sans" font-weight="bold" font-style="normal" units-per-em="1000" cap-height="600" x-height="400" ascent="700" descent="300" alphabetic="0" mathematical="350" ideographic="400" hanging="500">
        <font-face-src>
          <font-face-name name="Super Sans Bold"/>
        </font-face-src>
      </font-face>
      <missing-glyph><path d="M0,0h200v200h-200z"/></missing-glyph>
    </font>
  </defs>
  <text x="100" y="100" style="font-family:Super Sans,Helvetica,sans-serif">Text</text>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><defs><font horiz-adv-x="1000" id="Font1">
      <font-face alphabetic="0" ascent="700" cap-height="600" descent="300" font-family="Super Sans" font-style="normal" font-weight="bold" hanging="500" ideographic="400" mathematical="350" units-per-em="1000" x-height="400">
        <font-face-src>
          <font-face-name name="Super Sans Bold"/>
        </font-face-src>
      </font-face>
      <missing-glyph><path d="M0 0h200v200h-200z"/></missing-glyph>
    </font></defs><text style="font-family: 'Super Sans', Helvetica, sans-serif" x="100" y="100">Text</text></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns='http://www.w3.org/2000/svg'>
  <defs>
    <font id="Font1" horiz-adv-x="1000">
      <font-face font-family="Super Sans" font-weight="bold" font-style="normal"
          units-per-em="1000" cap-height="600" x-height="400"
          ascent="700" descent="300"
          alphabetic="0" mathematical="350" ideographic="400" hanging="500">
        <font-face-src>
          <font-face-name name="Super Sans Bold"/>
        </font-face-src>
      </font-face>
      <missing-glyph><path d="M0,0h200v200h-200z"/></missing-glyph>
    </font>
  </defs>
  <text x="100" y="100" style="font-family: 'Super Sans', Helvetica, sans-serif">Text</text>
</svg>

```
