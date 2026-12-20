## tokenizes: tokens

```
open[0,3|1,2] text[3,4] attr[10,11|12,13] attr[14,15|16,17] attr[18,19|20,21] open[4,22|5,9] open[22,29|23,28] attr[32,34|35,36] attr[37,42|43,44] open[29,45|30,31] open[45,49|46,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="p" name[1,2] content[3,49] startTag[0,3]
        childNodes[0]: Text[3,4] value="x"
        childNodes[1]: Element[29,45] name="b" name[30,31] content[45,45] startTag[29,45]
          attributes[0]: Attribute[32,36] name="id" value="2" name[32,34] value[35,36]
          attributes[1]: Attribute[37,44] name="class" value="1" name[37,42] value[43,44]
        childNodes[2]: Element[22,49] name="table" name[23,28] content[29,49] startTag[22,29]
          childNodes: Element[45,49] name="tbody" name[46,48] content[49,49]
            childNodes: Element[45,49] name="tr" name[46,48] content[49,49] startTag[45,49]
    attributes[0]: Attribute[10,13] name="c" value="3" name[10,11] value[12,13]
    attributes[1]: Attribute[14,17] name="b" value="2" name[14,15] value[16,17]
    attributes[2]: Attribute[18,21] name="a" value="1" name[18,19] value[20,21]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[4,22]:non-html-root warning[29,45]:unexpected-start-tag-implies-table-voodoo warning[49,49]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<html c="3" b="2" a="1"
  ><p>x<b id="2" class="1"></b><table><tr></tr></table></p></html
>
```

## prints {"mode":"minify"}: code

```
<html c=3 b=2 a=1><p>x<b id=2 class=1></b><table><tr></table></html>
```

## prints {"mode":"minify","sortAttributes":true}: code

```
<html a=1 b=2 c=3><p>x<b class=1 id=2></b><table><tr></table></html>
```

## prints {"mode":"copy"}: code

```
<p>x<html c=3 B=2 a=1><table><b id=2 class=1><tr>
```
