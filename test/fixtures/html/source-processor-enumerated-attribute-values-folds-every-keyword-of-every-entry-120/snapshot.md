## tokenizes: tokens

```
attr[7,14|16,26|15,16|26,27]" open[0,28|1,6] end=28
```

## parses: tree

```
Document[0,28]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,28] name="audio" name[1,6] content[28,28] startTag[0,28]
        attributes: Attribute[7,27] name="preload" value="ZzCustomZz" name[7,14] value[16,26]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[28,28]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<audio preload="ZzCustomZz"></audio>
```

## prints {"mode":"minify"}: code

```
<audio preload=ZzCustomZz></audio>
```

## prints {"mode":"copy"}: code

```
<audio preload="ZzCustomZz">
```
