## tokenizes: tokens

```
open[0,5|1,4] text[5,10] close[10,16|12,15] end=16
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,16] name="pre" name[1,4] content[5,10] startTag[0,5] endTag[10,16]
        childNodes: Text[5,10] value="a   b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<pre>a   b</pre>
```

## prints {"mode":"minify","collapseWhitespace":true}: code

```
<pre>a   b</pre>
```
