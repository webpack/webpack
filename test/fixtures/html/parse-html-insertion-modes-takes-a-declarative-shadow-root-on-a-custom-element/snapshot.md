## tokenizes: tokens

```
open[0,5|1,4] text[5,6] attr[16,30|31,35] open[6,36|7,15] close[36,47|38,46] text[47,48] end=48
```

## parses: tree

```
Document[0,48]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,48] name="x-y" name[1,4] content[5,48] startTag[0,5]
        childNodes[0]: Text[5,6] value="a"
        childNodes[1]: Element[6,47] name="template" name[7,15] content[36,36] startTag[6,36] endTag[36,47]
          content: DocumentFragment[0,0]
          attributes: Attribute[16,35] name="shadowrootmode" value="open" name[16,30] value[31,35]
        childNodes[2]: Text[47,48] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[48,48]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<x-y>a<template shadowrootmode="open"></template>b</x-y>
```

## prints {"mode":"copy"}: code

```
<x-y>a<template shadowrootmode=open></template>b
```

## prints {"mode":"minify"}: code

```
<x-y>a<template shadowrootmode=open></template>b</x-y>
```
