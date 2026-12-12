## tokenizes: tokens

```
attr[8,10|-1,-1] attr[11,12|-1,-1] attr[13,15|-1,-1] attr[16,21|23,24|22,23|24,25]" warning[25,26]:missing-whitespace-between-attributes attr[25,27|-1,-1] attr[28,33|-1,-1] attr[34,36|-1,-1] open[0,37|1,7] text[37,38] close[38,45|40,44] end=45
```

## parses: tree

```
Document[0,45]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,45] name="span{%" name[1,7] content[37,45] startTag[0,37]
        attributes[0]: Attribute[8,10] name="if" name[8,10]
        attributes[1]: Attribute[11,12] name="x" name[11,12]
        attributes[2]: Attribute[13,15] name="%}" name[13,15]
        attributes[3]: Attribute[16,25] name="title" value="a" name[16,21] value[23,24]
        attributes[4]: Attribute[25,27] name="{%" name[25,27]
        attributes[5]: Attribute[28,33] name="endif" name[28,33]
        childNodes: Text[37,38] value="t"
```

## parses: errors

```
warning[25,26]:missing-whitespace-between-attributes warning[0,37]:expected-doctype-but-got-start-tag warning[38,45]:unexpected-end-tag warning[45,45]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<span{% if x %} title="a"{% endif %}>t</span{%>
```

## prints {"mode":"minify"}: code

```
<span{% if x %} title=a {% endif %}>t</span{%>
```

## prints {"mode":"copy"}: code

```
<span{% if x %} title="a"{% endif %}>t</span>
```
