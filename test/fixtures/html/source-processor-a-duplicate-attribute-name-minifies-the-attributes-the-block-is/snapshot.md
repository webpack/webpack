## tokenizes: tokens

```
attr[3,8|10,19|9,10|19,20]" warning[20,21]:missing-whitespace-between-attributes attr[20,22|-1,-1] attr[23,25|-1,-1] attr[26,30|-1,-1] attr[31,33|-1,-1] attr[34,40|42,43|41,42|43,44]" warning[44,45]:missing-whitespace-between-attributes attr[44,46|-1,-1] attr[47,52|-1,-1] attr[53,55|-1,-1] open[0,56|1,2] text[56,57] close[57,61|59,60] end=61
```

## parses: tree

```
Document[0,61]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,61] name="p" name[1,2] content[56,57] startTag[0,56] endTag[57,61]
        attributes[0]: Attribute[3,20] name="class" value="  a   b  " name[3,8] value[10,19]
        attributes[1]: Attribute[20,22] name="{%" name[20,22]
        attributes[2]: Attribute[23,25] name="if" name[23,25]
        attributes[3]: Attribute[26,30] name="wide" name[26,30]
        attributes[4]: Attribute[31,33] name="%}" name[31,33]
        attributes[5]: Attribute[34,44] name="data-c" value="2" name[34,40] value[42,43]
        attributes[6]: Attribute[47,52] name="endif" name[47,52]
        childNodes: Text[56,57] value="t"
```

## parses: errors

```
warning[20,21]:missing-whitespace-between-attributes warning[44,45]:missing-whitespace-between-attributes warning[0,56]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p class="  a   b  "{% if wide %} data-c="2"{% endif %}>t</p>
```

## prints {"mode":"minify"}: code

```
<p class="a b"{% if wide %} data-c=2 {% endif %}>t
```
