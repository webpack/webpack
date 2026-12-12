## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] text[18,19] open[19,26|20,25] close[26,34|28,33] end=34
```

## parses: tree

```
Document[0,34]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,19] name="p" name[16,17] content[18,19] startTag[15,18]
        childNodes: Text[18,19] value="x"
      childNodes[1]: Element[19,34] name="table" name[20,25] content[26,26] startTag[19,26] endTag[26,34]
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><p>x</p><table></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>x<table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><p>x<table></table>
```
