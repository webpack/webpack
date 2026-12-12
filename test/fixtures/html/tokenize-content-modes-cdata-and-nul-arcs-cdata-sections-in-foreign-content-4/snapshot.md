## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content warning[15,16]:unexpected-null-character warning[17,18]:unexpected-null-character comment[5,22|7,21|5,7]<! close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="svg" svg name[1,4] content[5,22] startTag[0,5] endTag[22,28]
        childNodes: Text[5,22] value="a�b�c"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[15,16]:unexpected-null-character warning[17,18]:unexpected-null-character warning[5,22]:invalid-codepoint warning[5,22]:invalid-codepoint
```

## prints {"mode":"beautify"}: code

```
<svg>a�b�c</svg>
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: tokens

```
open[0,5|1,4] warning[15,16]:unexpected-null-character warning[17,18]:unexpected-null-character comment[5,22|14,19|5,14]<![CDATA[ close[22,28|24,27] end=28
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: callbacks

```
isForeign=true
```

## prints {"mode":"copy"}: code

```
"<svg><![CDATA[a\u0000b\u0000c]]></svg>"
```
