## tokenizes: tokens

```
open[0,10|1,9] text[10,13] attr[16,26|28,32|27,28|32,33]" open[13,34|14,15] close[34,38|36,37] text[38,39] close[39,50|41,49] text[50,51] end=51
```

## parses: tree

```
Document[0,51]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,50] name="template" name[1,9] content[10,39] startTag[0,10] endTag[39,50]
        content: DocumentFragment[0,0]
          childNodes[0]: Text[10,13] value="\n  "
          childNodes[1]: Element[13,38] name="i" name[14,15] content[34,34] startTag[13,34] endTag[34,38]
            attributes: Attribute[16,33] name="class.bind" value="icon" name[16,26] value[28,32]
          childNodes[2]: Text[38,39] value="\n"
      childNodes[1]: Text[50,51] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template>
  <i class.bind="icon"></i>
</template>

```

## prints {"mode":"minify"}: code

```
<template>
  <i class.bind=icon></i>
</template>
```
