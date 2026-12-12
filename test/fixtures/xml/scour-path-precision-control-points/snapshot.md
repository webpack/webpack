## tokenizes: tokens

```
comment[0,38|2,36|0,2]<? text[38,39] attr[44,49|51,77|50,51|77,78]" open[39,79|40,43] text[79,82] attr[88,89|91,451|90,91|451,452]" open[82,455|83,87|453,454]/ text[455,456] close[456,462|458,461] text[462,463] end=463
```

## parses: tree

```
Document[0,463]
  childNodes[0]: ProcessingInstruction[0,38] name="xml" value="version=\"1.0\" encoding=\"UTF-8\""
  childNodes[1]: Element[39,462] name="svg" name[40,43] content[79,456] startTag[39,79] endTag[456,462]
    attributes: Attribute[44,78] name="xmlns" value="http://www.w3.org/2000/svg" name[44,49] value[51,77]
    childNodes[0]: Text[79,82] value="\n  "
    childNodes[1]: Element[82,455] name="path" selfClosing name[83,87] content[455,455] startTag[82,455]
      attributes: Attribute[88,452] name="d" value="m 1.11 2.22 3.33 4.44            M 0 0            C 1.11 2.22 3.33 4.44 5.55 6.66            c 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66            M 0 0            S 1.11 2.22 3.33 4.44            s 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44            M 0 0            Q 1.11 2.22 3.33 4.44            q 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44" name[88,89] value[91,451]
    childNodes[2]: Text[455,456] value="\n"
```

## prints {"mode":"beautify"}: code

```
<?xml version="1.0" encoding="UTF-8"?><svg xmlns="http://www.w3.org/2000/svg">
  <path d="m 1.11 2.22 3.33 4.44
           M 0 0
           C 1.11 2.22 3.33 4.44 5.55 6.66
           c 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66
           M 0 0
           S 1.11 2.22 3.33 4.44
           s 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44
           M 0 0
           Q 1.11 2.22 3.33 4.44
           q 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44"/>
</svg>
```

## prints {"mode":"minify"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m 1.11 2.22 3.33 4.44            M 0 0            C 1.11 2.22 3.33 4.44 5.55 6.66            c 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66            M 0 0            S 1.11 2.22 3.33 4.44            s 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44            M 0 0            Q 1.11 2.22 3.33 4.44            q 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44"/>
</svg>
```

## prints {"mode":"minify","sortAttributes":true,"removeSvgMetadata":true,"removeSvgEditorData":true,"removeUnusedSvgNamespaces":true,"removeEmptyAttributes":true,"collapseWhitespace":true,"shortenSvgNumbers":true,"shortenSvgColors":true,"shortenSvgPathData":true,"removeEmptyElements":true,"sortSvgSymbols":true,"convertSvgShapes":true,"cleanupSvgStructure":true,"mergeSvgPaths":true,"reuseSvgPaths":true,"sortSvgDefinitions":true}: code

```
<svg xmlns="http://www.w3.org/2000/svg"><path d="m1.11 2.22 3.33 4.44M0 0c1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66M0 0s1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44M0 0Q1.11 2.22 3.33 4.44q1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44"/></svg>
```

## prints {"mode":"minify","renderEmbeddedSource":"builtin"}: code

```
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m 1.11 2.22 3.33 4.44            M 0 0            C 1.11 2.22 3.33 4.44 5.55 6.66            c 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66            M 0 0            S 1.11 2.22 3.33 4.44            s 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44            M 0 0            Q 1.11 2.22 3.33 4.44            q 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44"/>
</svg>
```

## prints {"mode":"copy"}: code

```
<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg">
  <path d="m 1.11 2.22 3.33 4.44
           M 0 0
           C 1.11 2.22 3.33 4.44 5.55 6.66
           c 1.11 2.22 3.33 4.44 5.55 6.66 1.11 2.22 3.33 4.44 5.55 6.66
           M 0 0
           S 1.11 2.22 3.33 4.44
           s 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44
           M 0 0
           Q 1.11 2.22 3.33 4.44
           q 1.11 2.22 3.33 4.44 1.11 2.22 3.33 4.44" />
</svg>

```
