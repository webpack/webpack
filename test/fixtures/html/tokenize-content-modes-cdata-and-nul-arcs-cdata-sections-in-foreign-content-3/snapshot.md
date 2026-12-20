## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,17|7,17|5,7]<! end=17
```

## parses: tree

```
Document[0,17]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,17] name="svg" svg name[1,4] content[5,17] startTag[0,5]
        childNodes: Text[5,17] value="abc"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag error[17,17]:eof-in-cdata warning[17,17]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<svg>abc</svg>
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: tokens

```
open[0,5|1,4] error[17,17]:eof-in-cdata comment[5,17|14,17|5,14]<![CDATA[ end=17
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: callbacks

```
isForeign=true
```

## prints {"mode":"copy"}: code

```
<svg><![CDATA[abc
```
