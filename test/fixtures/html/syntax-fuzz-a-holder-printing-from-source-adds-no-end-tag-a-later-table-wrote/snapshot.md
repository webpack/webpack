## tokenizes: tokens

```
open[0,6|1,4] open[6,13|7,12] open[13,18|14,16|16,17]/ open[18,22|19,21] open[22,26|23,25] open[26,30|27,29] warning[37,38]:unexpected-solidus-in-tag warning[37,38]:unexpected-character-in-attribute-name attr[37,38|-1,-1] warning[39,40]:unexpected-solidus-in-tag attr[39,42|-1,-1] open[30,43|31,36] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,43] name="big" name[1,4] content[6,37] startTag[0,6] endTag[37,43]
        childNodes[0]: Element[18,30] name="li" name[19,21] content[22,30] startTag[18,22]
          childNodes: Element[22,30] name="ul" name[23,25] content[26,30] startTag[22,26]
            childNodes: Element[26,30] name="li" name[27,29] content[30,30] startTag[26,30]
        childNodes[1]: Element[6,30] name="table" name[7,12] content[13,30] startTag[6,13]
          childNodes: Element[13,30] name="tbody" name[14,16] content[18,30]
            childNodes: Element[13,30] name="tr" name[14,16] content[18,30] startTag[13,18]
        childNodes[2]: Element[30,43] name="table" name[31,36] content[43,43] startTag[30,43]
          attributes[0]: Attribute[37,38] name="<" name[37,38]
          attributes[1]: Attribute[39,42] name="big" name[39,42]
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[13,18]:non-void-html-element-start-tag-with-trailing-solidus warning[18,22]:unexpected-start-tag-implies-table-voodoo warning[22,26]:unexpected-start-tag-implies-table-voodoo warning[26,30]:unexpected-start-tag-implies-table-voodoo warning[37,38]:unexpected-solidus-in-tag warning[37,38]:unexpected-character-in-attribute-name warning[39,40]:unexpected-solidus-in-tag warning[30,43]:unexpected-start-tag-implies-end-tag warning[43,43]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<big><table><tr /><li><ul><li><table/</big>
```

## prints {"mode":"minify"}: code

```
<big><table><tr/><li><ul><li><table/</big>
```

## prints {"mode":"copy"}: code

```
<big ><table><tr/><li><ul><li><table/</big>
```
