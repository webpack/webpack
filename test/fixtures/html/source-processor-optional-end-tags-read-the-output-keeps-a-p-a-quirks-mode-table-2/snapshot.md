## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] open[22,25|23,24] end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[22,25] name="p" name[23,24] content[25,25] startTag[22,25]
      childNodes[1]: Element[15,25] name="table" name[16,21] content[22,25] startTag[15,22]
```

## parses: errors

```
warning[22,25]:unexpected-start-tag-implies-table-voodoo warning[25,25]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html><p></p><table></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><p><table></table>
```

## prints {"mode":"copy"}: code

```
<!doctype html><table><p>
```
