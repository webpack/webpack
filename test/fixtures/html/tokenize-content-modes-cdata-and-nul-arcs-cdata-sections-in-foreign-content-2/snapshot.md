## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,19|7,18|5,7]<! text[19,20] close[20,26|22,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="svg" svg name[1,4] content[5,20] startTag[0,5] endTag[20,26]
        childNodes: Text[5,20] value="a]t"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg>a]t</svg>
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: tokens

```
open[0,5|1,4] comment[5,19|14,16|5,14]<![CDATA[ text[19,20] close[20,26|22,25] end=26
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: callbacks

```
isForeign=true
```

## prints {"mode":"copy"}: code

```
<svg><![CDATA[a]]]>t</svg>
```
