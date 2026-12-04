## tokenizes: tokens

```
open[0,3|1,2] open[3,12|4,11] open[12,15|13,14] open[15,22|16,21] open[22,25|23,24] text[25,26] end=26
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,26] name="b" name[1,2] content[3,26] startTag[0,3]
        childNodes: Element[3,26] name="marquee" name[4,11] content[12,26] startTag[3,12]
          childNodes: Element[12,26] name="b" name[13,14] content[15,26] startTag[12,15]
            childNodes[0]: Element[22,26] name="a" name[23,24] content[25,26] startTag[22,25]
              childNodes: Text[25,26] value="x"
            childNodes[1]: Element[15,26] name="table" name[16,21] content[22,26] startTag[15,22]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[22,25]:unexpected-start-tag-implies-table-voodoo warning[25,26]:unexpected-character-implies-table-voodoo warning[26,26]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b><marquee><b><a>x</a><table></table></b></marquee></b>
```

## prints {"mode":"beautify"}: code

```
<b><marquee><b><a>x</a><table></table></b></marquee></b>
```
