## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,25|16,24] close[25,32|27,31] open[32,38|33,37] open[38,41|39,40] close[41,48|43,47] close[48,59|50,58] end=59
```

## parses: tree

```
Document[0,59]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[15,59] name="template" name[16,24] content[25,48] startTag[15,25] endTag[48,59]
        content: DocumentFragment[0,0]
          childNodes: Element[32,48] name="form" name[33,37] content[38,41] startTag[32,38] endTag[41,48]
            childNodes: Element[38,41] name="b" name[39,40] content[41,41] startTag[38,41]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[25,32]:unexpected-end-tag warning[41,48]:end-tag-too-early-ignored
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><template><form><b></b></form></template>
```

## prints {"mode":"minify"}: code

```
<!doctype html><template><form><b></b></form></template>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><template></form><form><b></form></template>
```
