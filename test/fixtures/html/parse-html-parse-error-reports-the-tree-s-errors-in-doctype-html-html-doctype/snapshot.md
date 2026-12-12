## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] doctype[21,36|31,35|-1,-1|-1,-1] close[36,40|38,39] end=40
```

## parses: tree

```
Document[0,40]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,40] name="html" name[16,20] content[21,40] startTag[15,21]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,36]:unexpected-doctype warning[36,40]:end-tag-after-implied-root
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><!DOCTYPE html></x>
```
