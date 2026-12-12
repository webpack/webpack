## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,29|30,31] open[21,32|22,26] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,32] name="head" name[16,20] content[21,32] startTag[15,21]
    childNodes[1]: Element[0,0] name="body"
    attributes: Attribute[27,31] name="id" value="x" name[27,29] value[30,31]
```

## parses: errors

```
warning[21,32]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html id="x"><head></head></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html id=x><head></head></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><html id=x>
```
