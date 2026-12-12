## tokenizes: tokens

```
comment[0,54|2,52|0,2]<? text[54,55] attr[60,65|67,93|66,67|93,94]" open[55,95|56,59] text[95,100] attr[106,111|113,163|112,113|163,164]" attr[165,166|168,254|167,168|254,255]" open[100,258|101,105|256,257]/ text[258,263] attr[269,274|276,327|275,276|327,328]" attr[329,330|332,418|331,332|418,419]" open[263,422|264,268|420,421]/ text[422,423] close[423,429|425,428] text[429,430] end=430
```

## parses: tree

```
Document[0,430]
  childNodes[0]: ProcessingInstruction[0,54] name="xml" value="version=\"1.0\" encoding=\"UTF-8\" standalone=\"no\""
  childNodes[1]: Element[55,429] name="svg" name[56,59] content[95,423] startTag[55,95] endTag[423,429]
    attributes: Attribute[60,94] name="xmlns" value="http://www.w3.org/2000/svg" name[60,65] value[67,93]
    childNodes[0]: Text[95,100] value="\n    "
    childNodes[1]: Element[100,258] name="path" selfClosing name[101,105] content[258,258] startTag[100,258]
      attributes[0]: Attribute[106,164] name="style" value="fill: none; fill-rule: nonzero; fill-opacity: 0.5;" name[106,111] value[113,163]
      attributes[1]: Attribute[165,255] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[165,166] value[168,254]
    childNodes[2]: Text[258,263] value="\n    "
    childNodes[3]: Element[263,422] name="path" selfClosing name[264,268] content[422,422] startTag[263,422]
      attributes[0]: Attribute[269,328] name="style" value="fill: black; fill-rule: evenodd; fill-opacity: 0.5;" name[269,274] value[276,327]
      attributes[1]: Attribute[329,419] name="d" value="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" name[329,330] value[332,418]
    childNodes[4]: Text[422,423] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?><svg xmlns="http://www.w3.org/2000/svg">
    <path
  style="fill: none; fill-rule: nonzero; fill-opacity: 0.5;"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
    <path
  style="fill: black; fill-rule: evenodd; fill-opacity: 0.5;"
  d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"
/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path style="fill: none; fill-rule: nonzero; fill-opacity: 0.5;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
    <path style="fill: black; fill-rule: evenodd; fill-opacity: 0.5;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
</svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
    <path style="fill:none;fill-rule:nonzero;fill-opacity:.5" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
    <path style="fill:#000;fill-rule:evenodd;fill-opacity:.5" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888" fill="none"/><path d="M7.7592046 36.982095C7.8831049 40.873696 7.8339808 45.305308 7.8339808 49.436888" fill-opacity=".5" fill-rule="evenodd"/></svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<svg xmlns="http://www.w3.org/2000/svg">
    <path style="fill: none; fill-rule: nonzero; fill-opacity: 0.5;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
    <path style="fill: black; fill-rule: evenodd; fill-opacity: 0.5;" d="M 7.7592046,36.982095 C 7.8831049,40.873696 7.8339808,45.305308 7.8339808,49.436888  Z" />
</svg>

```
