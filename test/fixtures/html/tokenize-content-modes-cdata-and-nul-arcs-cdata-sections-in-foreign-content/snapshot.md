## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,23|7,22|5,7]<! text[23,24] close[24,30|26,29] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,30] name="svg" svg name[1,4] content[5,24] startTag[0,5] endTag[24,30]
        childNodes: Text[5,24] value="a]b]]ct"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<svg>a]b]]ct</svg>
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: tokens

```
open[0,5|1,4] comment[5,23|14,20|5,14]<![CDATA[ text[23,24] close[24,30|26,29] end=30
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: callbacks

```
isForeign=true
```

## prints {"mode":"copy"}: code

```
<svg><![CDATA[a]b]]c]]>t</svg>
```
