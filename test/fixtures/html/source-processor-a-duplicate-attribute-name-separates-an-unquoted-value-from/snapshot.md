## tokenizes: tokens

```
attr[5,8|10,15|9,10|15,16]" warning[16,17]:missing-whitespace-between-attributes attr[16,18|-1,-1] attr[19,21|-1,-1] attr[22,26|-1,-1] attr[27,29|-1,-1] attr[30,37|39,43|38,39|43,44]" warning[44,45]:missing-whitespace-between-attributes attr[44,46|-1,-1] attr[47,52|-1,-1] attr[53,55|-1,-1] open[0,57|1,4|55,56]/ end=57
```

## parses: tree

```
Document[0,57]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,57] name="img" selfClosing name[1,4] content[57,57] startTag[0,57]
        attributes[0]: Attribute[5,16] name="src" value="a.png" name[5,8] value[10,15]
        attributes[1]: Attribute[16,18] name="{%" name[16,18]
        attributes[2]: Attribute[19,21] name="if" name[19,21]
        attributes[3]: Attribute[22,26] name="lazy" name[22,26]
        attributes[4]: Attribute[27,29] name="%}" name[27,29]
        attributes[5]: Attribute[30,44] name="loading" value="lazy" name[30,37] value[39,43]
        attributes[6]: Attribute[47,52] name="endif" name[47,52]
```

## parses: errors

```
warning[16,17]:missing-whitespace-between-attributes warning[44,45]:missing-whitespace-between-attributes warning[0,57]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<img src="a.png"{% if lazy %} loading="lazy"{% endif %}/>
```

## prints {"mode":"minify"}: code

```
<img src=a.png {% if lazy %} loading=lazy {% endif %}/>
```
