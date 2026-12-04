## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] text[13,14] close[14,18|16,17] close[18,29|20,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[10,18] name="b" name[11,12] content[13,14] startTag[10,13] endTag[14,18]
        childNodes: Text[13,14] value="x"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,13]:unexpected-inhead-noscript-tag warning[18,29]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<noscript><b>x</b></noscript>
```

## prints {"mode":"beautify"}: code

```
<noscript><b>x</b></noscript>
```
