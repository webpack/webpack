## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,36|27,35] close[36,43|38,42] text[43,45] open[45,48|46,47] close[48,52|50,51] end=52
```

## parses: tree

```
Document[0,52]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,25] name="frameset" name[16,24] content[25,25] startTag[15,25]
```

## parses: errors

```
warning[43,44]:expected-eof-but-got-char warning[45,48]:expected-eof-but-got-start-tag warning[48,52]:expected-eof-but-got-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><frameset></frameset></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><frameset></frameset></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><frameset></frameset></html>x <b></b>
```
