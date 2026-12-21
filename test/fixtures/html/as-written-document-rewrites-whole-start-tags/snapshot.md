## tokenizes: tokens

```
attr[4,5|7,8|6,7|8,9]" attr[10,15|17,20|16,17|20,21]" attr[23,24|25,26] open[0,28|1,2] open[28,35|29,34] open[35,38|36,37] open[38,45|39,44] text[45,46] open[46,51|47,50] open[51,56|52,55] attr[64,65|67,68|66,67|68,69]" open[56,72|57,63|70,71]/ attr[78,79|80,81] open[72,84|73,77|82,83]/ close[84,90|86,89] end=90
```

## parses: tree

```
Document[0,90]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,90] name="b" name[1,2] content[28,90] startTag[0,28]
        attributes[0]: Attribute[4,9] name="x" value="1" name[4,5] value[7,8]
        attributes[1]: Attribute[10,21] name="title" value="a b" name[10,15] value[17,20]
        attributes[2]: Attribute[23,26] name="y" value="2" name[23,24] value[25,26]
        childNodes[0]: Element[35,38] name="b" name[36,37] content[38,38] startTag[35,38]
        childNodes[1]: Element[28,38] name="table" name[29,34] content[35,38] startTag[28,35]
        childNodes[2]: Element[0,0] name="b"
          childNodes[0]: Text[45,46] value="x"
          childNodes[1]: Element[46,90] name="div" name[47,50] content[51,90] startTag[46,51]
            childNodes: Element[51,90] name="svg" svg name[52,55] content[56,84] startTag[51,56] endTag[84,90]
              childNodes[0]: Element[56,72] name="circle" svg selfClosing name[57,63] content[72,72] startTag[56,72]
                attributes: Attribute[64,69] name="r" value="1" name[64,65] value[67,68]
              childNodes[1]: Element[72,84] name="path" svg selfClosing name[73,77] content[84,84] startTag[72,84]
                attributes: Attribute[78,81] name="d" value="a" name[78,79] value[80,81]
        childNodes[3]: Element[38,90] name="table" name[39,44] content[45,90] startTag[38,45]
```

## parses: errors

```
warning[0,28]:expected-doctype-but-got-start-tag warning[35,38]:unexpected-start-tag-implies-table-voodoo warning[38,45]:unexpected-start-tag-implies-end-tag warning[45,46]:unexpected-character-implies-table-voodoo warning[46,51]:unexpected-start-tag-implies-table-voodoo warning[51,56]:unexpected-start-tag-implies-table-voodoo warning[90,90]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<b  x="1" title="a b"  y=2 ><table><b><table>x<div><svg><circle r="1" /><path d=a /></svg>
```

## prints {"mode":"minify"}: code

```
<b x=1 title="a b" y=2><table><b><table>x<div><svg><circle r=1 /><path d=a /></svg>
```
