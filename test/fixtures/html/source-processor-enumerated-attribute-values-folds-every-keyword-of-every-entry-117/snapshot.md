## tokenizes: tokens

```
attr[7,14|16,24|15,16|24,25]" open[0,26|1,6] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="audio" name[1,6] content[26,26] startTag[0,26]
        attributes: Attribute[7,25] name="preload" value="metadata" name[7,14] value[16,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<audio preload="metadata"></audio>
```

## prints {"mode":"minify"}: code

```
<audio preload=metadata></audio>
```

## prints {"mode":"copy"}: code

```
<audio preload="metadata">
```
