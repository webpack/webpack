## tokenizes: tokens

```
attr[3,8|10,23|9,10|23,24]" warning[24,25]:missing-whitespace-between-attributes attr[24,26|-1,-1] attr[27,29|-1,-1] attr[30,31|-1,-1] attr[32,34|-1,-1] attr[35,38|-1,-1] attr[39,44|-1,-1] attr[45,47|-1,-1] open[0,48|1,2] text[48,49] close[49,53|51,52] end=53
```

## parses: tree

```
Document[0,53]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,53] name="p" name[1,2] content[48,49] startTag[0,48] endTag[49,53]
        attributes[0]: Attribute[3,24] name="style" value="color : red ;" name[3,8] value[10,23]
        attributes[1]: Attribute[24,26] name="{%" name[24,26]
        attributes[2]: Attribute[27,29] name="if" name[27,29]
        attributes[3]: Attribute[30,31] name="x" name[30,31]
        attributes[4]: Attribute[32,34] name="%}" name[32,34]
        attributes[5]: Attribute[35,38] name="a{%" name[35,38]
        attributes[6]: Attribute[39,44] name="endif" name[39,44]
        childNodes: Text[48,49] value="t"
```

## parses: errors

```
warning[24,25]:missing-whitespace-between-attributes warning[0,48]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p style="color : red ;"{% if x %} a{% endif %}>t</p>
```

## prints {"mode":"minify"}: code

```
<p style="color : red ;"{% if x %} a{% endif %}>t
```
