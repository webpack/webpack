## tokenizes: tokens

```
attr[5,14|16,20|15,16|20,21]" open[0,22|1,4] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="div" name[1,4] content[22,22] startTag[0,22]
        attributes: Attribute[5,21] name="inputmode" value="NONE" name[5,14] value[16,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<div inputmode="NONE"></div>
```

## prints {"mode":"minify"}: code

```
<div inputmode=none></div>
```

## prints {"mode":"copy"}: code

```
<div inputmode="NONE">
```
