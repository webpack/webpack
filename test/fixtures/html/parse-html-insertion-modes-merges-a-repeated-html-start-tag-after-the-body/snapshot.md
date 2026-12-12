## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] close[16,23|18,22] attr[29,31|33,34|32,33|34,35]" open[23,36|24,28] end=36
```

## parses: tree

```
Document[0,36]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[15,16] value="X"
    attributes: Attribute[29,35] name="id" value="x" name[29,31] value[33,34]
```

## parses: errors

```
warning[23,36]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><html id="x">X</body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><html id=x>X</body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>X</body><html id="x">
```
