## tokenizes: tokens

```
attr[3,8|10,19|9,10|19,20]" open[0,21|1,2] text[21,22] close[22,26|24,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="p" name[1,2] content[21,22] startTag[0,21] endTag[22,26]
        attributes: Attribute[3,20] name="title" value="a &am" name[3,8] value[10,19]
        childNodes: Text[21,22] value="t"
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p title="a &amp;am">t</p>
```

## prints {"mode":"minify"}: code

```
<p title="a &am">t
```
