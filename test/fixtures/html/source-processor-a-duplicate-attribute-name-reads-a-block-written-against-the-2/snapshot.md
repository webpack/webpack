## tokenizes: tokens

```
attr[6,8|-1,-1] attr[9,11|-1,-1] attr[12,13|-1,-1] attr[14,16|-1,-1] attr[17,22|24,25|23,24|25,26]" warning[26,27]:missing-whitespace-between-attributes attr[26,28|-1,-1] attr[29,34|-1,-1] attr[35,37|-1,-1] open[0,38|1,5] text[38,39] close[39,46|41,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="span" name[1,5] content[38,39] startTag[0,38] endTag[39,46]
        attributes[0]: Attribute[6,8] name="{%" name[6,8]
        attributes[1]: Attribute[9,11] name="if" name[9,11]
        attributes[2]: Attribute[12,13] name="x" name[12,13]
        attributes[3]: Attribute[14,16] name="%}" name[14,16]
        attributes[4]: Attribute[17,26] name="title" value="a" name[17,22] value[24,25]
        attributes[5]: Attribute[29,34] name="endif" name[29,34]
        childNodes: Text[38,39] value="t"
```

## parses: errors

```
warning[26,27]:missing-whitespace-between-attributes warning[0,38]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<span {% if x %} title="a"{% endif %}>t</span>
```

## prints {"mode":"minify"}: code

```
<span {% if x %} title=a {% endif %}>t</span>
```
