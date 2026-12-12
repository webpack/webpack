## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] close[15,24|17,23] open[24,32|25,31] open[32,35|33,34] close[35,44|37,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[24,44] name="select" name[25,31] content[32,35] startTag[24,32] endTag[35,44]
        childNodes: Element[32,35] name="b" name[33,34] content[35,35] startTag[32,35]
```

## parses: errors

```
warning[15,24]:unexpected-end-tag-before-html warning[35,44]:end-tag-too-early
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><select><b></b></select>
```

## prints {"mode":"minify"}: code

```
<!doctype html><select><b></b></select>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html></select><select><b></select>
```
