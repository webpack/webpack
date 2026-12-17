## tokenizes: tokens

```
open[0,3|1,2] warning[39,44]:control-character-reference text[3,45] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="p" name[1,2] content[3,45] startTag[0,3]
        childNodes: Text[3,45] value="a & b < c > d e\nf\rg"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[39,44]:control-character-reference
```

## prints {"mode":"beautify"}: code

```
<p>a &amp; b &lt; c &gt; d&nbsp;e&#10;f&#13;g</p>
```

## prints {"mode":"minify"}: code

```
<p>a & b < c > d e
f&#13;g
```

## prints {"mode":"copy"}: code

```
<p>a &amp; b &lt; c &gt; d&nbsp;e&#10;f&#13;g
```
