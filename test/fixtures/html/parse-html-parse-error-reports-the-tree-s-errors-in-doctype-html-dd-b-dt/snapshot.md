## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,19|16,18] open[19,22|20,21] open[22,26|23,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,22] name="dd" name[16,18] content[19,22] startTag[15,19]
        childNodes: Element[19,22] name="b" name[20,21] content[22,22] startTag[19,22]
      childNodes[1]: Element[22,26] name="dt" name[23,25] content[26,26] startTag[22,26]
```

## parses: errors

```
warning[22,26]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><dd><b></b></dd><dt></dt>
```

## prints {"mode":"minify"}: code

```
<!doctype html><dd><b></b><dt></dt>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><dd><b><dt>
```
