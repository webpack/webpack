## tokenizes: tokens

```
open[0,3|1,2] open[3,8|4,7] text[8,9] attr[19,33|35,39|34,35|39,40]" open[9,41|10,18] close[41,52|43,51] text[52,53] close[53,57|55,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,3] name="b" name[1,2] content[3,3] startTag[0,3]
      childNodes[1]: Element[3,57] name="div" name[4,7] content[8,57] startTag[3,8]
        childNodes[0]: Element[9,52] name="template" name[10,18] content[41,41] startTag[9,41] endTag[41,52]
          content: DocumentFragment[0,0]
          attributes: Attribute[19,40] name="shadowrootmode" value="open" name[19,33] value[35,39]
        childNodes[1]: Element[0,57] name="b"
          childNodes: Text[8,53] value="ab"
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[53,57]:adoption-agency-1.3 warning[57,57]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b></b><div><template shadowrootmode="open"></template><b>ab</b></div>
```

## prints {"mode":"minify"}: code

```
<b></b><div><template shadowrootmode=open></template><b>ab</b></div>
```

## prints {"mode":"copy"}: code

```
<b><div>a<template shadowrootmode="open"></template>b</b>
```
