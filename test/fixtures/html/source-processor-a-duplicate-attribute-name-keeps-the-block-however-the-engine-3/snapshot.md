## tokenizes: tokens

```
attr[4,9|11,14|10,11|14,15]" warning[15,16]:missing-whitespace-between-attributes attr[15,17|-1,-1] attr[18,21|-1,-1] attr[22,23|-1,-1] attr[24,26|-1,-1] attr[27,28|-1,-1] attr[29,31|-1,-1] attr[32,38|40,41|39,40|41,42]" warning[42,43]:missing-whitespace-between-attributes attr[42,44|-1,-1] attr[45,51|-1,-1] attr[52,54|-1,-1] open[0,55|1,3] text[55,56] close[56,61|58,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,61] name="li" name[1,3] content[55,56] startTag[0,55] endTag[56,61]
        attributes[0]: Attribute[4,15] name="class" value="row" name[4,9] value[11,14]
        attributes[1]: Attribute[15,17] name="{%" name[15,17]
        attributes[2]: Attribute[18,21] name="for" name[18,21]
        attributes[3]: Attribute[22,23] name="x" name[22,23]
        attributes[4]: Attribute[24,26] name="in" name[24,26]
        attributes[5]: Attribute[27,28] name="y" name[27,28]
        attributes[6]: Attribute[29,31] name="%}" name[29,31]
        attributes[7]: Attribute[32,42] name="data-x" value="1" name[32,38] value[40,41]
        attributes[8]: Attribute[45,51] name="endfor" name[45,51]
        childNodes: Text[55,56] value="t"
```

## parses: errors

```
warning[15,16]:missing-whitespace-between-attributes warning[42,43]:missing-whitespace-between-attributes warning[0,55]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<li class="row"{% for x in y %} data-x="1"{% endfor %}>t</li>
```

## prints {"mode":"minify"}: code

```
<li class=row {% for x in y %} data-x=1 {% endfor %}>t
```
