## tokenizes: tokens

```
open[0,7|1,6] open[7,14|8,13] open[14,24|15,23] close[24,32|26,31] close[32,43|34,42] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="table" name[1,6] content[7,43] startTag[0,7]
        childNodes: Element[7,43] name="tbody" name[8,13] content[14,43] startTag[7,14]
          childNodes: Element[14,43] name="template" name[15,23] content[24,32] startTag[14,24] endTag[32,43]
            content: DocumentFragment[0,0]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[24,32]:unexpected-end-tag warning[43,43]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<table><tbody><template></template></tbody></table>
```

## prints {"mode":"minify"}: code

```
<table><tbody><template></template></table>
```

## prints {"mode":"copy"}: code

```
<table><tbody><template></tbody></template>
```
