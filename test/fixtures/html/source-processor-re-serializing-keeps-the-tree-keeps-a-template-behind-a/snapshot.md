## tokenizes: tokens

```
open[0,7|1,6] open[7,12|8,11] close[12,17|14,16] open[17,27|18,26] end=27
```

## parses: tree

```
Document[0,27]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[12,17] name="br" selfClosing name[13,16] content[17,12] endTag[12,17]
      childNodes[1]: Element[0,27] name="table" name[1,6] content[7,27] startTag[0,7]
        childNodes[0]: Element[7,12] name="colgroup" name[8,11] content[12,12]
          childNodes: Element[7,12] name="col" selfClosing name[8,11] content[12,12] startTag[7,12]
        childNodes[1]: Element[17,27] name="template" name[18,26] content[27,27] startTag[17,27]
          content: DocumentFragment[0,0]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[12,17]:unexpected-end-tag-implies-table-voodoo warning[12,17]:unexpected-end-tag-treated-as warning[27,27]:eof-in-template warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<br /><table><col /></colgroup><template></template></table>
```

## prints {"mode":"copy"}: code

```
<table><col></br><template>
```

## prints {"mode":"minify"}: code

```
<br><table><col></colgroup><template></template></table>
```
