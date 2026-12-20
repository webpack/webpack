## tokenizes: tokens

```
attr[10,14|16,20|15,16|20,21]" open[0,22|1,9] close[22,33|24,32] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,33] name="textarea" name[1,9] content[22,22] startTag[0,22] endTag[22,33]
        attributes: Attribute[10,21] name="wrap" value="SOFT" name[10,14] value[16,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<textarea wrap="SOFT"></textarea>
```

## prints {"mode":"minify"}: code

```
<textarea wrap=SOFT></textarea>
```
