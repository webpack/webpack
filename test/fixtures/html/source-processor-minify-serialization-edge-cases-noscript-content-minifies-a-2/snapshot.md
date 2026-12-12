## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,15|6,14] text[15,16] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="p" name[1,2] content[3,16] startTag[0,3]
        childNodes: Text[3,16] value="ab"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,15]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<p>ab</p>
```

## prints {"mode":"minify"}: code

```
<p>ab
```

## prints {"mode":"copy"}: code

```
<p>a</noscript>b
```
