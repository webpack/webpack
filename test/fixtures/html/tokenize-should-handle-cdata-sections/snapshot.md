## tokenizes: tokens

```
open[0,5|1,4] warning[5,14]:cdata-in-html-content comment[5,27|7,26|5,7]<! text[27,30] close[30,36|32,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,36] name="div" name[1,4] content[5,30] startTag[0,5] endTag[30,36]
        childNodes[0]: Comment[5,27] value="[CDATA[<img src='x'"
        childNodes[1]: Text[27,30] value="]]>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,14]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<div><![CDATA[<img src='x'>]]></div>
```

## prints {"mode":"minify"}: code

```
<div>]]></div>
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: tokens

```
open[0,5|1,4] comment[5,30|14,27|5,14]<![CDATA[ close[30,36|32,35] end=36
```

## parses {"entry":"tokenize","options":{"isForeign":true},"visit":true}: callbacks

```
isForeign=true
```
