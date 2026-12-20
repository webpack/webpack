## tokenizes: tokens

```
open[0,3|1,2] warning[27,32]:control-character-reference text[3,34] close[34,38|36,37] end=38
```

## parses: tree

```
Document[0,38]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,38] name="p" name[1,2] content[3,34] startTag[0,3] endTag[34,38]
        childNodes: Text[3,34] value="a & b < c > d \r e"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[27,32]:control-character-reference
```

## prints {"mode":"beautify"}: code

```
<p>a &amp; b &lt; c &gt; d &#13; e</p>
```

## prints {"mode":"minify"}: code

```
<p>a & b < c > d &#13; e
```
