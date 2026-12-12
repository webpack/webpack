## tokenizes: tokens

```
open[0,3|1,2] text[3,15] end=15
```

## parses: tree

```
Document[0,15]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,15] name="p" name[1,2] content[3,15] startTag[0,3]
        childNodes: Text[3,15] value="a <b>c"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p>a &lt;b&gt;c</p>
```

## prints {"mode":"minify"}: code

```
<p>a &lt;b>c
```

## prints {"mode":"copy"}: code

```
<p>a &lt;b&gt;c
```
