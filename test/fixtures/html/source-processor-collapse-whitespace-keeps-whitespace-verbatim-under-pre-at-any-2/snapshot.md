## tokenizes: tokens

```
open[0,5|1,4] open[5,11|6,10] text[11,16] close[16,23|18,22] close[23,29|25,28] end=29
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="pre" name[1,4] content[5,23] startTag[0,5] endTag[23,29]
        childNodes: Element[5,23] name="span" name[6,10] content[11,16] startTag[5,11] endTag[16,23]
          childNodes: Text[11,16] value="a   b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<pre><span>a   b</span></pre>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<pre><span>a   b</span></pre>
```
