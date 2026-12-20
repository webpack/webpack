## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,20|17,19] open[20,25|21,24] close[25,31|27,30] close[31,36|33,35] close[36,47|38,46] end=47
```

## parses: tree

```
Document[0,47]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,47] name="body" name[1,5] content[6,47] startTag[0,6]
      childNodes: Element[6,47] name="template" name[7,15] content[16,36] startTag[6,16] endTag[36,47]
        content: DocumentFragment[0,0]
          childNodes[0]: Element[16,31] name="tr" name[17,19] content[20,31] startTag[16,20]
          childNodes[1]: Element[20,31] name="div" name[21,24] content[25,25] startTag[20,25] endTag[25,31]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[20,25]:unexpected-start-tag-implies-table-voodoo warning[25,31]:unexpected-end-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<body><template><tr></tr><div></div></template></body>
```

## prints {"mode":"copy"}: code

```
<body><template><tr><div></div></tr></template>
```
