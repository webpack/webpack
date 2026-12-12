## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,31|23,30] close[31,41|33,40] close[41,51|43,50] end=51
```

## parses: tree

```
Document[0,51]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[15,51] name="table" name[16,21] content[22,51] startTag[15,22]
        childNodes: Element[22,41] name="caption" name[23,30] content[31,31] startTag[22,31] endTag[31,41]
```

## parses: errors

```
warning[41,51]:unexpected-end-tag warning[51,51]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table><caption></caption></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table><caption></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><caption></caption></caption>
```
