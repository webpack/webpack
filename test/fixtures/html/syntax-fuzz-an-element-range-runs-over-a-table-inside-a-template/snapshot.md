## tokenizes: tokens

```
open[0,11|1,9] open[11,18|12,17] open[18,29|19,27] close[29,40|31,39] open[40,43|41,42] open[43,46|44,45] open[46,53|47,52] warning[55,56]:unknown-named-character-reference text[53,56] end=56
```

## parses: tree

```
Document[0,56]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,56] name="template" name[1,9] content[11,56] startTag[0,11]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[11,56] name="thead" name[12,17] content[18,56] startTag[11,18]
            childNodes: Element[18,40] name="template" name[19,27] content[29,29] startTag[18,29] endTag[29,40]
              content: DocumentFragment[0,0]
          childNodes[1]: Element[40,56] name="a" name[41,42] content[43,56] startTag[40,43]
            childNodes: Element[43,56] name="t" name[44,45] content[46,56] startTag[43,46]
              childNodes: Text[53,56] value="&a;"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag warning[40,43]:unexpected-start-tag-implies-table-voodoo warning[43,46]:unexpected-start-tag-implies-table-voodoo warning[46,53]:unexpected-start-tag-implies-end-tag warning[55,56]:unknown-named-character-reference warning[53,54]:unexpected-character-implies-table-voodoo warning[54,55]:unexpected-character-implies-table-voodoo warning[55,56]:unexpected-character-implies-table-voodoo warning[56,56]:eof-in-template
```

## prints {"mode":"beautify"}: code

```
<template
><thead><template ></template></thead><a><T>&a;</T></a></template>
```

## prints {"mode":"minify"}: code

```
<template><thead><template></template></thead><a><t>&a;</t></a></template>
```

## prints {"mode":"copy"}: code

```
<template
><thead><template ></template><a><T><table>&a;
```
