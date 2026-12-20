## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,21|-1,-1] attr[22,24|-1,-1] attr[25,33|-1,-1] attr[34,37|-1,-1] attr[38,49|-1,-1] attr[50,55|-1,-1] attr[56,59|-1,-1] open[0,60|1,6] end=60
```

## parses: tree

```
Document[0,60]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,60] name="input" selfClosing name[1,6] content[60,60] startTag[0,60]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,21] name="{%-" name[18,21]
        attributes[2]: Attribute[22,24] name="if" name[22,24]
        attributes[3]: Attribute[25,33] name="required" name[25,33]
        attributes[4]: Attribute[34,37] name="-%}" name[34,37]
        attributes[5]: Attribute[38,49] name="required{%-" name[38,49]
        attributes[6]: Attribute[50,55] name="endif" name[50,55]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,60]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{%- if required -%} required{%- endif -%}>
```

## prints {"mode":"minify"}: code

```
<input type=text {%- if required -%} required{%- endif -%}>
```
