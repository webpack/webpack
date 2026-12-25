## tokenizes: tokens

```
open[0,10|1,9] open[10,13|11,12] close[13,17|15,16] warning[18,19]:invalid-first-character-of-tag-name text[17,19] open[19,22|20,21] attr[27,30|31,32] open[22,33|23,26] open[33,36|34,35] open[36,39|37,38] open[39,46|40,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,46] name="template" name[1,9] content[10,46] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[10,17] name="p" name[11,12] content[13,13] startTag[10,13] endTag[13,17]
          childNodes[1]: Text[17,19] value="<&"
          childNodes[2]: Element[19,33] name="p" name[20,21] content[22,33] startTag[19,22]
            childNodes: Element[22,33] name="img" selfClosing name[23,26] content[33,33] startTag[22,33]
              attributes: Attribute[27,32] name="src" value="x" name[27,30] value[31,32]
          childNodes[3]: Element[33,36] name="p" name[34,35] content[36,36] startTag[33,36]
          childNodes[4]: Element[36,46] name="p" name[37,38] content[39,46] startTag[36,39]
            childNodes: Element[39,46] name="table" name[40,45] content[46,46] startTag[39,46]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[18,19]:invalid-first-character-of-tag-name warning[46,46]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template
  ><p></p
  ><&amp;<p><img src="x" /></p
  ><p></p
  ><p><table></table></p></template
>
```

## prints {"mode":"minify"}: code

```
<template><p></p><&<p><img src=x><p><p><table></table></template>
```

## prints {"mode":"copy"}: code

```
<template><p></p><&<p><img src=x><p><p><table>
```
