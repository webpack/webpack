## tokenizes: tokens

```
attr[3,10|12,30|11,12|30,31]" warning[31,32]:missing-whitespace-between-attributes attr[31,33|-1,-1] attr[34,36|-1,-1] attr[37,38|-1,-1] attr[39,41|-1,-1] attr[42,45|-1,-1] attr[46,51|-1,-1] attr[52,54|-1,-1] open[0,55|1,2] text[55,56] close[56,60|58,59] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,60] name="p" name[1,2] content[55,56] startTag[0,55] endTag[56,60]
        attributes[0]: Attribute[3,31] name="onclick" value="a  &&  b()" name[3,10] value[12,30]
        attributes[1]: Attribute[31,33] name="{%" name[31,33]
        attributes[2]: Attribute[34,36] name="if" name[34,36]
        attributes[3]: Attribute[37,38] name="x" name[37,38]
        attributes[4]: Attribute[39,41] name="%}" name[39,41]
        attributes[5]: Attribute[42,45] name="a{%" name[42,45]
        attributes[6]: Attribute[46,51] name="endif" name[46,51]
        childNodes: Text[55,56] value="t"
```

## parses: errors

```
warning[31,32]:missing-whitespace-between-attributes warning[0,55]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p onclick="a  &amp;&amp;  b()"{% if x %} a{% endif %}>t</p>
```

## prints {"mode":"minify"}: code

```
<p onclick="a  &&  b()"{% if x %} a{% endif %}>t
```
