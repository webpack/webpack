## tokenizes: tokens

```
attr[8,15|17,27|16,17|27,28]" open[0,29|1,7] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="iframe" name[1,7] content[29,29] startTag[0,29]
        attributes: Attribute[8,28] name="loading" value="ZzCustomZz" name[8,15] value[17,27]
```

## parses: errors

```
warning[0,29]:expected-doctype-but-got-start-tag warning[29,29]:expected-named-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<iframe loading="ZzCustomZz"></iframe>
```

## prints {"mode":"minify"}: code

```
<iframe loading=ZzCustomZz></iframe>
```

## prints {"mode":"copy"}: code

```
<iframe loading="ZzCustomZz">
```
