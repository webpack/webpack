## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,21|17,20] open[21,26|22,25] open[26,29|27,28] close[29,35|31,34] end=35
```

## parses: tree

```
Document[0,35]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[21,35] name="div" name[22,25] content[26,29] startTag[21,26] endTag[29,35]
        childNodes: Element[26,29] name="b" name[27,28] content[29,29] startTag[26,29]
```

## parses: errors

```
warning[15,21]:unexpected-end-tag-before-html warning[29,35]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><div><b></b></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><div><b></b></div>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></div><div><b></div>
```
