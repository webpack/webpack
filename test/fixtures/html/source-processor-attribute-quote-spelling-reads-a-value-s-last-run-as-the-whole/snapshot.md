## tokenizes: tokens

```
open[0,3|1,2] text[3,12] close[12,16|14,15] end=16
```

## parses: tree

```
Document[0,16]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="p" name[1,2] content[3,12] startTag[0,3] endTag[12,16]
        childNodes: Text[3,12] value="a &am"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a &amp;am</p>
```

## prints {"mode":"minify"}: code

```
<p>a &am
```
