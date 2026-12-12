## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,29|26,28] close[29,34|31,33] open[34,43|35,42] close[43,51|45,50] close[51,62|53,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,62] name="template" name[16,24] content[25,51] startTag[15,25] endTag[51,62]
        content: DocumentFragment[0,0]
          childNodes: Element[25,29] name="tr" name[26,28] content[29,29] startTag[25,29]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[34,43]:unexpected-start-tag warning[43,51]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><template><tr></tr></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><tr></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><tr></tr><caption></table></template>
```
