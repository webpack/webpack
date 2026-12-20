## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,96] attr[105,107|109,126|108,109|126,127]" open[96,128|97,104] text[128,131] attr[140,144|146,150|145,146|150,151]" attr[152,158|160,215|159,160|215,216]" open[131,219|132,139|217,218]/ text[219,220] close[220,230|222,229] text[230,231] close[231,237|233,236] text[237,238] end=238
```

## parses: tree

```
Document[0,238]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,237] name="svg" name[56,59] content[95,231] startTag[55,95] endTag[231,237]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,96] value="\n"
    childNodes[1]: Element[96,230] name="pattern" name[97,104] content[128,220] startTag[96,128] endTag[220,230]
      attributes: Attribute[105,127] name="id" value="Polka_Dot_Pattern" name[105,107] value[109,126]
      childNodes[0]: Text[128,131] value="\n  "
      childNodes[1]: Element[131,219] name="polygon" selfClosing name[132,139] content[219,219] startTag[131,219]
        attributes[0]: Attribute[140,151] name="fill" value="none" name[140,144] value[146,150]
        attributes[1]: Attribute[152,216] name="points" value="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896" name[152,158] value[160,215]
      childNodes[2]: Text[219,220] value="\n"
    childNodes[2]: Text[230,231] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
<pattern id="Polka_Dot_Pattern">
  <polygon
  fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"
/>
</pattern>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<pattern id="Polka_Dot_Pattern">
  <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"/>
</pattern>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><pattern id="Polka_Dot_Pattern"><path d="M71.125-1.896h-69V-70.896h69z" fill="none"/></pattern></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
<pattern id="Polka_Dot_Pattern">
  <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896"/>
</pattern>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
<pattern id="Polka_Dot_Pattern">
  <polygon fill="none" points="71.125,-1.896 2.125,-1.896 2.125,-70.896 71.125,-70.896" />
</pattern>
</svg>

```
