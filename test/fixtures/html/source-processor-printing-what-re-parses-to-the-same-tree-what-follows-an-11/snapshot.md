## tokenizes: tokens

```
open[0,10|1,9] open[10,21|11,20] text[21,34] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,34] name="template" name[1,9] content[10,34] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,34] name="plaintext" name[11,20] content[21,34] startTag[10,21]
            childNodes: Text[21,34] value="a</template>b"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[34,34]:eof-in-template
```

## prints {"mode":"minify"}: code

```
<template><plaintext>a</template>b
```

## prints {"mode":"beautify"}: code

```
<template><plaintext>a</template>b
```

## prints {"mode":"minify","removeImpliedTags":"all","collapseWhitespace":"all"}: code

```
<template><plaintext>a</template>b
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes: Element[0,34] name="template" name[1,9] content[10,34] startTag[0,10]
        content: DocumentFragment[0,0]
          childNodes: Element[10,34] name="plaintext" name[11,20] content[21,34] startTag[10,21]
            childNodes: Text[21,34] value="a</template>b"
    childNodes[1]: Element[0,0] name="body"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[34,34]:eof-in-template
```
