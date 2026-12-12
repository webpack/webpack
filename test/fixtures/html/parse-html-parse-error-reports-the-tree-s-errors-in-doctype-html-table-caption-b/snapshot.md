## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,31|23,30] open[31,34|32,33] close[34,44|36,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,44] name="table" name[16,21] content[22,44] startTag[15,22]
        childNodes: Element[22,44] name="caption" name[23,30] content[31,34] startTag[22,31] endTag[34,44]
          childNodes: Element[31,34] name="b" name[32,33] content[34,34] startTag[31,34]
```

## parses: errors

```
warning[34,44]:expected-one-end-tag-but-got-another warning[44,44]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><caption><b></b></caption></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><caption><b></b></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><caption><b></caption>
```
