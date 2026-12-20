## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] doctype[17,32|27,31|-1,-1|-1,-1] close[32,38|34,37] open[38,48|39,47] close[48,59|50,58] open[59,64|60,63] close[64,75|66,74] close[75,83|77,82] end=83
```

## parses: tree

```
Document[0,83]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,83] name="table" name[1,6] content[7,75] startTag[0,7] endTag[75,83]
        childNodes: Element[7,64] name="colgroup" name[8,16] content[17,64] startTag[7,17]
          childNodes[0]: Element[38,59] name="template" name[39,47] content[48,48] startTag[38,48] endTag[48,59]
            content: DocumentFragment[0,0]
          childNodes[1]: Element[59,64] name="col" selfClosing name[60,63] content[64,64] startTag[59,64]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[17,32]:unexpected-doctype warning[32,38]:no-end-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><template></template><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><colgroup><template></template><col></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><!DOCTYPE html></col><template></template><col></colgroup></table>
```
