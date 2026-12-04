## tokenizes: tokens

```
open[0,5|1,4] close[5,11|7,10] text[11,13] end=13
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,13] name="pre" name[1,4] content[5,13] startTag[0,5]
        childNodes: Text[11,13] value="\n>"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[5,11]:unexpected-end-tag warning[13,13]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<pre>

></pre>
```

## prints {"mode":"beautify"}: code

```
<pre>

></pre>
```
