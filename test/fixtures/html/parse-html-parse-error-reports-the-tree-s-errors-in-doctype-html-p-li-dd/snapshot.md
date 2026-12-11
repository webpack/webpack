## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,22|19,21] open[22,26|23,25] end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,18] name="p" name[16,17] content[18,18] startTag[15,18]
      childNodes[1]: Element[18,26] name="li" name[19,21] content[22,26] startTag[18,22]
        childNodes: Element[22,26] name="dd" name[23,25] content[26,26] startTag[22,26]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><p></p><li><dd></dd></li>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p></p><li><dd>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><p><li><dd>
```
