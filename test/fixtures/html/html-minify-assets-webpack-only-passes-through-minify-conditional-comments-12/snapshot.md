## tokenizes: tokens

```
attr[4,9|11,12|10,11|12,13]" open[0,14|1,2] text[14,15] close[15,19|17,18] end=19
```

## parses: tree

```
Document[0,19]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,19] name="b" name[1,2] content[14,15] startTag[0,14] endTag[15,19]
        attributes: Attribute[4,13] name="class" value="x" name[4,9] value[11,12]
        childNodes: Text[14,15] value="1"
```

## parses: errors

```
warning[0,14]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<b class="x">1</b>
```

## prints {"mode":"minify"}: code

```
<b class=x>1</b>
```

## prints {"mode":"copy"}: code

```
<b  class="x">1</b>
```
