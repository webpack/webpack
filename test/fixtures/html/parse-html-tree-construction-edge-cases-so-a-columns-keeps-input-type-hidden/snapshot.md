## tokenizes: tokens

```
open[0,7|1,6] attr[14,18|20,26|19,20|26,27]" open[7,28|8,13] attr[35,39|41,45|40,41|45,46]" open[28,47|29,34] close[47,55|49,54] end=55
```

## parses: tree

```
Document[0,55]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[28,47] name="input" selfClosing name[29,34] content[47,47] startTag[28,47]
        attributes: Attribute[35,46] name="type" value="text" name[35,39] value[41,45]
      childNodes[1]: Element[0,55] name="table" name[1,6] content[7,47] startTag[0,7] endTag[47,55]
        childNodes: Element[7,28] name="input" selfClosing name[8,13] content[28,28] startTag[7,28]
          attributes: Attribute[14,27] name="type" value="hidden" name[14,18] value[20,26]
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-start-tag warning[7,28]:unexpected-hidden-input-in-table warning[28,47]:unexpected-start-tag-implies-table-voodoo
```

## prints {"mode":"beautify"}: code

```
<input type="text" /><table><input type="hidden" /></table>
```

## prints {"mode":"minify"}: code

```
<input type=text><table><input type=hidden></table>
```

## prints {"mode":"copy"}: code

```
<table><input type="hidden"><input type="text"></table>
```
