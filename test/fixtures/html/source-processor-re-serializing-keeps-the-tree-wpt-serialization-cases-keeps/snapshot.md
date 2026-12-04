## tokenizes: tokens

```
open[0,10|1,9] text[10,29] close[29,40|31,39] end=40
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,10] name="noscript" name[1,9] content[10,10] startTag[0,10]
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[10,29] value="& <>"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[10,29]:char-in-head-noscript warning[29,40]:unexpected-end-tag
```

## prints {"mode":"minify"}: code

```
<noscript>&amp;&nbsp;&lt;&gt;</noscript>
```

## prints {"mode":"beautify"}: code

```
<noscript>&amp;&nbsp;&lt;&gt;</noscript>
```
