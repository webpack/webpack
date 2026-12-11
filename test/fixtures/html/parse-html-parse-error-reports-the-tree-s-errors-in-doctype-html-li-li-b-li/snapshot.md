## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,20|17,19] open[20,24|21,23] open[24,27|25,26] close[27,32|29,31] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[20,32] name="li" name[21,23] content[24,27] startTag[20,24] endTag[27,32]
        childNodes: Element[24,27] name="b" name[25,26] content[27,27] startTag[24,27]
```

## parses: errors

```
warning[15,20]:unexpected-end-tag-before-html warning[27,32]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><li><b></b></li>
```

## prints {"mode":"minify"}: code

```
<!doctype html><li><b></b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></li><li><b></li>
```
