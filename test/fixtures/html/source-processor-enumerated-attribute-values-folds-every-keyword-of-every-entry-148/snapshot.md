## tokenizes: tokens

```
attr[8,12|14,24|13,14|24,25]" open[0,26|1,7] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="button" name[1,7] content[26,26] startTag[0,26]
        attributes: Attribute[8,25] name="type" value="ZzCustomZz" name[8,12] value[14,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<button type="ZzCustomZz"></button>
```

## prints {"mode":"minify"}: code

```
<button type=ZzCustomZz></button>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<button></button>
```

## prints {"mode":"copy"}: code

```
<button type="ZzCustomZz">
```
