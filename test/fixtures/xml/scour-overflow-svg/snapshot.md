## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" attr[95,106|108,136|107,108|136,137]" attr[138,143|145,161|144,145|161,162]" open[55,163|56,59] text[163,166] attr[171,176|178,193|177,178|193,194]" open[166,195|167,170] text[195,200] attr[206,208|210,213|209,210|213,214]" attr[215,217|219,222|218,219|222,223]" attr[224,230|232,236|231,232|236,237]" open[200,240|201,205|238,239]/ text[240,243] close[243,249|245,248] text[249,252] attr[257,262|264,280|263,264|280,281]" open[252,282|253,256] text[282,287] attr[293,295|297,300|296,297|300,301]" attr[302,304|306,309|305,306|309,310]" attr[311,317|319,323|318,319|323,324]" open[287,327|288,292|325,326]/ text[327,330] close[330,336|332,335] text[336,337] close[337,343|339,342] text[343,344] end=344
```

## parses: tree

```
Document[0,344]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,343] name="svg" name[56,59] content[163,337] startTag[55,163] endTag[337,343]
    attributes[0]: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    attributes[1]: Attribute[95,137] name="xmlns:xlink" value="http://www.w3.org/1999/xlink" name[95,106] value[108,136]
    attributes[2]: Attribute[138,162] name="style" value="overflow:visible" name[138,143] value[145,161]
    childNodes[0]: Text[163,166] value="\n  "
    childNodes[1]: Element[166,249] name="svg" name[167,170] content[195,243] startTag[166,195] endTag[243,249]
      attributes: Attribute[171,194] name="style" value="overflow:hidden" name[171,176] value[178,193]
      childNodes[0]: Text[195,200] value="\n    "
      childNodes[1]: Element[200,240] name="line" selfClosing name[201,205] content[240,240] startTag[200,240]
        attributes[0]: Attribute[206,214] name="x2" value="100" name[206,208] value[210,213]
        attributes[1]: Attribute[215,223] name="y2" value="100" name[215,217] value[219,222]
        attributes[2]: Attribute[224,237] name="stroke" value="#000" name[224,230] value[232,236]
      childNodes[2]: Text[240,243] value="\n  "
    childNodes[2]: Text[249,252] value="\n  "
    childNodes[3]: Element[252,336] name="svg" name[253,256] content[282,330] startTag[252,282] endTag[330,336]
      attributes: Attribute[257,281] name="style" value="overflow:visible" name[257,262] value[264,280]
      childNodes[0]: Text[282,287] value="\n    "
      childNodes[1]: Element[287,327] name="line" selfClosing name[288,292] content[327,327] startTag[287,327]
        attributes[0]: Attribute[293,301] name="x2" value="100" name[293,295] value[297,300]
        attributes[1]: Attribute[302,310] name="y2" value="100" name[302,304] value[306,309]
        attributes[2]: Attribute[311,324] name="stroke" value="#000" name[311,317] value[319,323]
      childNodes[2]: Text[327,330] value="\n  "
    childNodes[4]: Text[336,337] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg
  xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"
  style="overflow:visible"
>
  <svg style="overflow:hidden">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
  <svg style="overflow:visible">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="overflow:visible">
  <svg style="overflow:hidden">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
  <svg style="overflow:visible">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg style="overflow:visible" xmlns="http://www.w3.org/2000/svg"><svg style="overflow:hidden"><path d="M0 0l100 100" stroke="#000"/></svg><svg style="overflow:visible"><path d="M0 0l100 100" stroke="#000"/></svg></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="overflow:visible">
  <svg style="overflow:hidden">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
  <svg style="overflow:visible">
    <line x2="100" y2="100" stroke="#000"/>
  </svg>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" style="overflow:visible">
  <svg style="overflow:hidden">
    <line x2="100" y2="100" stroke="#000" />
  </svg>
  <svg style="overflow:visible">
    <line x2="100" y2="100" stroke="#000" />
  </svg>
</svg>

```
