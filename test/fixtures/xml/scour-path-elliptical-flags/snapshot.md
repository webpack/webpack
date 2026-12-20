## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,51|53,69|52,53|69,70]" attr[71,76|78,104|77,78|104,105]" open[39,106|40,43] text[106,108] attr[114,115|117,141|116,117|141,142]" attr[143,147|149,153|148,149|153,154]" attr[155,161|163,167|162,163|167,168]" open[108,170|109,113|168,169]/ text[170,172] attr[178,179|181,205|180,181|205,206]" attr[207,211|213,217|212,213|217,218]" attr[219,225|227,232|226,227|232,233]" open[172,235|173,177|233,234]/ text[235,237] attr[243,244|246,270|245,246|270,271]" attr[272,276|278,282|277,278|282,283]" attr[284,290|292,296|291,292|296,297]" open[237,299|238,242|297,298]/ text[299,301] attr[307,308|310,334|309,310|334,335]" attr[336,340|342,346|341,342|346,347]" attr[348,354|356,359|355,356|359,360]" open[301,362|302,306|360,361]/ text[362,363] close[363,369|365,368] text[369,370] end=370
```

## parses: tree

```
Document[0,370]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,369] name="svg" name[40,43] content[106,363] startTag[39,106] endTag[363,369]
    attributes[0]: Attribute[44,70] name="viewBox" value="-100 -50 300 150" name[44,51] value[53,69]
    attributes[1]: Attribute[71,105] name="xmlns" value="http://www.w3.org/2000/svg" name[71,76] value[78,104]
    childNodes[0]: Text[106,108] value="\n "
    childNodes[1]: Element[108,170] name="path" selfClosing name[109,113] content[170,170] startTag[108,170]
      attributes[0]: Attribute[114,142] name="d" value="m0 0a100 50 0 0 0 100 50" name[114,115] value[117,141]
      attributes[1]: Attribute[143,154] name="fill" value="none" name[143,147] value[149,153]
      attributes[2]: Attribute[155,168] name="stroke" value="#000" name[155,161] value[163,167]
    childNodes[2]: Text[170,172] value="\n "
    childNodes[3]: Element[172,235] name="path" selfClosing name[173,177] content[235,235] startTag[172,235]
      attributes[0]: Attribute[178,206] name="d" value="m0 0a100 50 0 0  0100 50" name[178,179] value[181,205]
      attributes[1]: Attribute[207,218] name="fill" value="none" name[207,211] value[213,217]
      attributes[2]: Attribute[219,233] name="stroke" value="green" name[219,225] value[227,232]
    childNodes[4]: Text[235,237] value="\n "
    childNodes[5]: Element[237,299] name="path" selfClosing name[238,242] content[299,299] startTag[237,299]
      attributes[0]: Attribute[243,271] name="d" value="m0 0a100 50 0 00  100 50" name[243,244] value[246,270]
      attributes[1]: Attribute[272,283] name="fill" value="none" name[272,276] value[278,282]
      attributes[2]: Attribute[284,297] name="stroke" value="blue" name[284,290] value[292,296]
    childNodes[6]: Text[299,301] value="\n "
    childNodes[7]: Element[301,362] name="path" selfClosing name[302,306] content[362,362] startTag[301,362]
      attributes[0]: Attribute[307,335] name="d" value="m0 0a100 50 0   00100 50" name[307,308] value[310,334]
      attributes[1]: Attribute[336,347] name="fill" value="none" name[336,340] value[342,346]
      attributes[2]: Attribute[348,360] name="stroke" value="red" name[348,354] value[356,359]
    childNodes[8]: Text[362,363] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg viewBox="-100 -50 300 150" xmlns="http://www.w3.org/2000/svg">
 <path d="m0 0a100 50 0 0 0 100 50" fill="none" stroke="#000"/>
 <path d="m0 0a100 50 0 0  0100 50" fill="none" stroke="green"/>
 <path d="m0 0a100 50 0 00  100 50" fill="none" stroke="blue"/>
 <path d="m0 0a100 50 0   00100 50" fill="none" stroke="red"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg viewBox="-100 -50 300 150" xmlns="http://www.w3.org/2000/svg">
 <path d="m0 0a100 50 0 0 0 100 50" fill="none" stroke="#000"/>
 <path d="m0 0a100 50 0 0  0100 50" fill="none" stroke="green"/>
 <path d="m0 0a100 50 0 00  100 50" fill="none" stroke="blue"/>
 <path d="m0 0a100 50 0   00100 50" fill="none" stroke="red"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg viewBox="-100 -50 300 150" xmlns="http://www.w3.org/2000/svg"><path d="m0 0a100 50 0 00100 50" fill="none" stroke="#000"/><path d="m0 0a100 50 0 00100 50" fill="none" stroke="green"/><path d="m0 0a100 50 0 00100 50" fill="none" stroke="blue"/><path d="m0 0a100 50 0 00100 50" fill="none" stroke="red"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg viewBox="-100 -50 300 150" xmlns="http://www.w3.org/2000/svg">
 <path d="m0 0a100 50 0 0 0 100 50" fill="none" stroke="#000"/>
 <path d="m0 0a100 50 0 0  0100 50" fill="none" stroke="green"/>
 <path d="m0 0a100 50 0 00  100 50" fill="none" stroke="blue"/>
 <path d="m0 0a100 50 0   00100 50" fill="none" stroke="red"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg viewBox="-100 -50 300 150" xmlns="http://www.w3.org/2000/svg">
 <path d="m0 0a100 50 0 0 0 100 50" fill="none" stroke="#000"/>
 <path d="m0 0a100 50 0 0  0100 50" fill="none" stroke="green"/>
 <path d="m0 0a100 50 0 00  100 50" fill="none" stroke="blue"/>
 <path d="m0 0a100 50 0   00100 50" fill="none" stroke="red"/>
</svg>

```
