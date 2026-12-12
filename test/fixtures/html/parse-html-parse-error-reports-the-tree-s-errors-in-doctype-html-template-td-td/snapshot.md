## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] open[25,29|26,28] close[29,34|31,33] close[34,39|36,38] open[39,48|40,47] close[48,56|50,55] close[56,67|58,66] end=67
```

## parses: tree

```
Document[0,67]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,67] name="template" name[16,24] content[25,56] startTag[15,25] endTag[56,67]
        content: DocumentFragment[0,0]
          childNodes: Element[25,34] name="td" name[26,28] content[29,29] startTag[25,29] endTag[29,34]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[34,39]:unexpected-end-tag warning[39,48]:unexpected-start-tag warning[48,56]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><template><td></td></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><td></td></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template><td></td></tr><caption></table></template>
```
