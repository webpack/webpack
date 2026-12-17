## tokenizes: tokens

```
open[0,10|1,9] text[10,13] open[13,23|14,22] text[23,26] close[26,37|28,36] text[37,38] close[38,49|40,48] text[49,51] open[51,61|52,60] text[61,64] open[64,74|65,73] text[74,141] close[141,152|143,151] text[152,153] close[153,164|155,163] text[164,165] end=165
```

## parses: tree

```
Document[0,165]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[0,49] name="template" name[1,9] content[10,38] startTag[0,10] endTag[38,49]
        content: DocumentFragment[0,0]
          childNodes[0]: Text[10,13] value="\n  "
          childNodes[1]: Element[13,37] name="template" name[14,22] content[23,26] startTag[13,23] endTag[26,37]
            content: DocumentFragment[0,0]
              childNodes: Text[23,26] value="foo"
          childNodes[2]: Text[37,38] value="\n"
      childNodes[1]: Text[49,51] value="\n\n"
      childNodes[2]: Element[51,164] name="template" name[52,60] content[61,153] startTag[51,61] endTag[153,164]
        content: DocumentFragment[0,0]
          childNodes[0]: Text[61,64] value="\n  "
          childNodes[1]: Element[64,152] name="template" name[65,73] content[74,141] startTag[64,74] endTag[141,152]
            content: DocumentFragment[0,0]
              childNodes: Text[74,141] value="foooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo"
          childNodes[2]: Text[152,153] value="\n"
      childNodes[3]: Text[164,165] value="\n"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<template>
  <template>foo</template>
</template>

<template>
  <template
    >foooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo</template
  >
</template>

```

## prints {"mode":"minify"}: code

```
<template>
  <template>foo</template>
</template><template>
  <template>foooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo</template>
</template>
```

## prints {"mode":"copy"}: code

```
<template>
  <template>foo</template>
</template>

<template>
  <template>foooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooooo</template>
</template>

```
