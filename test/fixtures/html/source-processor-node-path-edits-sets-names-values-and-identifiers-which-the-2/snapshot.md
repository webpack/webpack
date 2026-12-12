## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] text[18,19] end=19
```

## parses: tree

```
Document[0,19]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,19] name="p" name[16,17] content[18,19] startTag[15,18]
        childNodes: Text[18,19] value="x"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p>x
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><p>x
```
