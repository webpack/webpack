## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] open[96,99|97,98] text[99,101] open[101,108|102,107] text[108,115] close[115,123|117,122] text[123,125] attr[131,136|138,141|137,138|141,142]" attr[143,149|151,154|150,151|154,155]" attr[156,160|162,167|161,162|167,168]" open[125,171|126,130|169,170]/ text[171,173] attr[181,183|185,188|184,185|188,189]" attr[190,192|194,197|193,194|197,198]" attr[199,200|202,204|201,202|204,205]" attr[206,210|212,218|211,212|218,219]" open[173,222|174,180|220,221]/ text[222,223] close[223,227|225,226] text[227,228] open[228,231|229,230] text[231,233] open[233,239|234,238] text[239,246] close[246,253|248,252] text[253,255] attr[261,266|268,271|267,268|271,272]" attr[273,279|281,284|280,281|284,285]" attr[286,290|292,297|291,292|297,298]" open[255,301|256,260|299,300]/ text[301,303] attr[311,313|315,318|314,315|318,319]" attr[320,322|324,327|323,324|327,328]" attr[329,330|332,334|331,332|334,335]" attr[336,340|342,348|341,342|348,349]" open[303,352|304,310|350,351]/ text[352,353] close[353,357|355,356] text[357,358] close[358,364|360,363] text[364,365] end=365
```

## parses: tree

```
Document[0,365]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,364] name="svg" name[56,59] content[95,358] startTag[55,95] endTag[358,364]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,227] name="g" name[97,98] content[99,223] startTag[96,99] endTag[223,227]
      childNodes[0]: Text[99,101] value="\n "
      childNodes[1]: Element[101,123] name="title" name[102,107] content[108,115] startTag[101,108] endTag[115,123]
        childNodes: Text[108,115] value="Group 1"
      childNodes[2]: Text[123,125] value="\n "
      childNodes[3]: Element[125,171] name="rect" selfClosing name[126,130] content[171,171] startTag[125,171]
        attributes[0]: Attribute[131,142] name="width" value="300" name[131,136] value[138,141]
        attributes[1]: Attribute[143,155] name="height" value="200" name[143,149] value[151,154]
        attributes[2]: Attribute[156,168] name="fill" value="green" name[156,160] value[162,167]
      childNodes[4]: Text[171,173] value="\n "
      childNodes[5]: Element[173,222] name="circle" selfClosing name[174,180] content[222,222] startTag[173,222]
        attributes[0]: Attribute[181,189] name="cx" value="200" name[181,183] value[185,188]
        attributes[1]: Attribute[190,198] name="cy" value="100" name[190,192] value[194,197]
        attributes[2]: Attribute[199,205] name="r" value="50" name[199,200] value[202,204]
        attributes[3]: Attribute[206,219] name="fill" value="yellow" name[206,210] value[212,218]
      childNodes[6]: Text[222,223] value="\n"
    childNodes[2]: Text[227,228] value="\n"
    childNodes[3]: Element[228,357] name="g" name[229,230] content[231,353] startTag[228,231] endTag[353,357]
      childNodes[0]: Text[231,233] value="\n "
      childNodes[1]: Element[233,253] name="desc" name[234,238] content[239,246] startTag[233,239] endTag[246,253]
        childNodes: Text[239,246] value="Group 1"
      childNodes[2]: Text[253,255] value="\n "
      childNodes[3]: Element[255,301] name="rect" selfClosing name[256,260] content[301,301] startTag[255,301]
        attributes[0]: Attribute[261,272] name="width" value="300" name[261,266] value[268,271]
        attributes[1]: Attribute[273,285] name="height" value="200" name[273,279] value[281,284]
        attributes[2]: Attribute[286,298] name="fill" value="green" name[286,290] value[292,297]
      childNodes[4]: Text[301,303] value="\n "
      childNodes[5]: Element[303,352] name="circle" selfClosing name[304,310] content[352,352] startTag[303,352]
        attributes[0]: Attribute[311,319] name="cx" value="200" name[311,313] value[315,318]
        attributes[1]: Attribute[320,328] name="cy" value="100" name[320,322] value[324,327]
        attributes[2]: Attribute[329,335] name="r" value="50" name[329,330] value[332,334]
        attributes[3]: Attribute[336,349] name="fill" value="yellow" name[336,340] value[342,348]
      childNodes[6]: Text[352,353] value="\n"
    childNodes[4]: Text[357,358] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<g>
 <title>Group 1</title>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
<g>
 <desc>Group 1</desc>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <title>Group 1</title>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
<g>
 <desc>Group 1</desc>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><title>Group 1</title><path fill="green" d="M0 0h300v200H0"/><circle fill="yellow" cx="200" cy="100" r="50"/><desc>Group 1</desc><path fill="green" d="M0 0h300v200H0"/><circle fill="yellow" cx="200" cy="100" r="50"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <title>Group 1</title>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
<g>
 <desc>Group 1</desc>
 <rect width="300" height="200" fill="green"/>
 <circle cx="200" cy="100" r="50" fill="yellow"/>
</g>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<g>
 <title>Group 1</title>
 <rect width="300" height="200" fill="green" />
 <circle cx="200" cy="100" r="50" fill="yellow" />
</g>
<g>
 <desc>Group 1</desc>
 <rect width="300" height="200" fill="green" />
 <circle cx="200" cy="100" r="50" fill="yellow" />
</g>
</svg>

```
