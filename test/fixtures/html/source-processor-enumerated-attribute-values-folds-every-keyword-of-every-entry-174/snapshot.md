## tokenizes: tokens

```
attr[6,12|14,24|13,14|24,25]" open[0,26|1,5] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="form" name[1,5] content[26,26] startTag[0,26]
        attributes: Attribute[6,25] name="method" value="ZzCustomZz" name[6,12] value[14,24]
```

## parses: errors

```
warning[0,26]:expected-doctype-but-got-start-tag warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<form method="ZzCustomZz"></form>
```

## prints {"mode":"minify"}: code

```
<form method=ZzCustomZz></form>
```

## prints {"mode":"minify","removeRedundantAttributes":"all"}: code

```
<form></form>
```

## prints {"mode":"copy"}: code

```
<form method="ZzCustomZz">
```
