## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,18|16,17] open[18,23|19,22] close[23,27|25,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,18] name="b" name[16,17] content[18,18] startTag[15,18]
      childNodes[1]: Element[18,27] name="div" name[19,22] content[23,27] startTag[18,23]
        childNodes: Element[0,27] name="b"
```

## parses: errors

```
warning[23,27]:adoption-agency-1.3 warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><b></b><div><b></b></div>
```

## prints {"mode":"minify"}: code

```
<!doctype html><b></b><div><b></b></div>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><b><div></b>
```
