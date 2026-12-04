## tokenizes: tokens

```
open[0,5|1,4] open[5,8|6,7] text[8,9] close[9,13|11,12] close[13,19|15,18] open[19,22|20,21] text[22,23] end=23
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,19] name="div" name[1,4] content[5,13] startTag[0,5] endTag[13,19]
        childNodes: Element[5,13] name="b" name[6,7] content[8,9] startTag[5,8] endTag[9,13]
          childNodes: Text[8,9] value="x"
      childNodes[1]: Element[19,23] name="p" name[20,21] content[22,23] startTag[19,22]
        childNodes: Text[22,23] value="y"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<div><b>x</b></div><p>y
```

## prints {"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: code

```
<div><b>x</b></div><p>y
```

## prints {"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: check

```
{"asserted":["<div><b>x</b></div><p>y",["-doc"]]}
```

## prints {"mode":"minify","visit":{"fixture":"skipRoot"},"check":{"fixture":"printedAndLog"}}: visits

```
-doc
```
