## tokenizes: tokens

```
open[0,10|1,9] open[10,17|11,16] open[17,21|18,20] open[21,25|22,24] text[25,26] close[26,34|28,33] close[34,45|36,44] end=45
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,45] name="template" name[1,9] content[10,34] startTag[0,10] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes: Element[10,34] name="table" name[11,16] content[17,26] startTag[10,17] endTag[26,34]
            childNodes: Element[17,34] name="tbody" name[18,20] content[21,34]
              childNodes: Element[17,34] name="tr" name[18,20] content[21,34] startTag[17,21]
                childNodes: Element[21,34] name="td" name[22,24] content[25,34] startTag[21,25]
                  childNodes: Text[25,26] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"minify"}: code

```
<template><table><tr><td>x</table></template>
```

## prints {"mode":"minify","transforms":{"removeOptionalTags":false}}: code

```
<template><table><tbody><tr><td>x</td></tr></tbody></table></template>
```

## prints {"mode":"beautify"}: code

```
<template><table><tr><td>x</td></tr></table></template>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,45] name="template" name[1,9] content[10,34] startTag[0,10] endTag[34,45]
        content: DocumentFragment[0,0]
          childNodes: Element[10,34] name="table" name[11,16] content[17,26] startTag[10,17] endTag[26,34]
            childNodes: Element[17,34] name="tbody" name[18,20] content[21,34]
              childNodes: Element[17,34] name="tr" name[18,20] content[21,34] startTag[17,21]
                childNodes: Element[21,34] name="td" name[22,24] content[25,34] startTag[21,25]
                  childNodes: Text[25,26] value="x"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```
