## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] doctype[22,37|32,36|-1,-1|-1,-1] open[37,44|38,43] close[44,52|46,51] close[52,60|54,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,37] name="table" name[16,21] content[22,37] startTag[15,22]
      childNodes[1]: Element[37,52] name="table" name[38,43] content[44,44] startTag[37,44] endTag[44,52]
```

## parses: errors

```
warning[22,37]:unexpected-doctype warning[37,44]:unexpected-start-tag-implies-end-tag warning[52,60]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><table></table><table></table>
```

## prints {"mode":"minify"}: code

```
<!doctype html><table></table><table></table>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><table><!DOCTYPE html><table></table></table>
```
