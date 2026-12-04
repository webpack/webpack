## tokenizes: tokens

```
open[0,3|1,2] open[3,7|4,6] open[7,14|8,13] open[14,17|15,16] open[17,24|18,23] close[24,28|26,27] open[28,32|29,31] close[32,36|34,35] text[36,37] open[37,47|38,46] end=47
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,47] name="i" name[1,2] content[3,47] startTag[0,3]
        childNodes: Element[3,47] name="h1" name[4,6] content[7,47] startTag[3,7]
          childNodes[0]: Element[14,17] name="a" name[15,16] content[17,17] startTag[14,17]
          childNodes[1]: Element[28,47] name="dd" name[29,31] content[32,47] startTag[28,32]
            childNodes[0]: Element[32,36] name="p" name[33,35] content[36,32] endTag[32,36]
            childNodes[1]: Element[0,0] name="a"
              childNodes[0]: Text[36,37] value=" "
              childNodes[1]: Element[37,47] name="noframes" name[38,46] content[47,47] startTag[37,47]
          childNodes[2]: Element[7,47] name="table" name[8,13] content[14,47] startTag[7,14]
            childNodes: Element[17,47] name="thead" name[18,23] content[24,47] startTag[17,24]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[14,17]:unexpected-start-tag-implies-table-voodoo warning[24,28]:unexpected-end-tag-implies-table-voodoo warning[24,28]:adoption-agency-4.4 warning[28,32]:unexpected-start-tag-implies-table-voodoo warning[32,36]:unexpected-end-tag-implies-table-voodoo warning[32,36]:unexpected-end-tag warning[36,37]:unexpected-character-implies-table-voodoo warning[37,47]:unexpected-start-tag-implies-table-voodoo warning[47,47]:expected-named-closing-tag-but-got-eof warning[47,47]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<i><h1><table><a><thead></i><dd></p> <noframes>
```

## prints {"mode":"beautify"}: code

```
<i><h1><table><a><thead></i><dd></p> <noframes>
```
