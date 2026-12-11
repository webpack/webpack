## tokenizes: tokens

```
attr[7,14|16,20|15,16|20,21]" open[0,22|1,6] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,22] name="audio" name[1,6] content[22,22] startTag[0,22]
        attributes: Attribute[7,21] name="preload" value="none" name[7,14] value[16,20]
```

## parses: errors

```
warning[0,22]:expected-doctype-but-got-start-tag warning[22,22]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<audio preload="none"></audio>
```

## prints {"mode":"minify"}: code

```
<audio preload=none></audio>
```

## prints {"mode":"copy"}: code

```
<audio preload="none">
```
