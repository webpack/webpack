## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,19|17,18] open[19,22|20,21] open[22,25|23,24] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[19,29] name="p" name[20,21] content[22,25] startTag[19,22] endTag[25,29]
        childNodes: Element[22,25] name="b" name[23,24] content[25,25] startTag[22,25]
```

## parses: errors

```
warning[15,19]:unexpected-end-tag-before-html warning[25,29]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><p><b></b></p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><b></b>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></p><p><b></p>
```
