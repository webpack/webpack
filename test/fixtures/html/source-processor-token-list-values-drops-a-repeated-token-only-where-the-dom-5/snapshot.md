## tokenizes: tokens

```
attr[5,14|16,19|15,16|19,20]" open[0,21|1,4] text[21,22] close[22,28|24,27] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="div" name[1,4] content[21,22] startTag[0,21] endTag[22,28]
        attributes: Attribute[5,20] name="accesskey" value="k k" name[5,14] value[16,19]
        childNodes: Text[21,22] value="x"
```

## parses: errors

```
warning[0,21]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div accesskey="k k">x</div>
```
