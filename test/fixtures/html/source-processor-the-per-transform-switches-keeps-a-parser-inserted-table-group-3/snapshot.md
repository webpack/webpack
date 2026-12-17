## tokenizes: tokens

```
open[0,7|1,6] open[7,17|8,16] open[17,22|18,21] close[22,33|24,32] open[33,38|34,37] close[38,46|40,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="table" name[1,6] content[7,38] startTag[0,7] endTag[38,46]
        childNodes[0]: Element[7,22] name="colgroup" name[8,16] content[17,22] startTag[7,17]
          childNodes: Element[17,22] name="col" selfClosing name[18,21] content[22,22] startTag[17,22]
        childNodes[1]: Element[33,38] name="colgroup" name[34,37] content[38,38]
          childNodes: Element[33,38] name="col" selfClosing name[34,37] content[38,38] startTag[33,38]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<table><colgroup><col /></colgroup><colgroup><col /></colgroup></table>
```

## prints {"mode":"minify"}: code

```
<table><col><colgroup><col></table>
```

## prints {"mode":"copy"}: code

```
<table><colgroup><col></colgroup><col></table>
```

## prints {"mode":"minify","transforms":{"removeOptionalTags":false}}: code

```
<table><colgroup><col></colgroup><colgroup><col></colgroup></table>
```
