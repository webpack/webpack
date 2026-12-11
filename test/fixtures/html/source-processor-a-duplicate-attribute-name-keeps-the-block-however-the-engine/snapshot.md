## tokenizes: tokens

```
attr[7,11|13,17|12,13|17,18]" warning[18,19]:missing-whitespace-between-attributes attr[18,22|-1,-1] attr[23,33|-1,-1] attr[34,51|-1,-1] open[0,52|1,6] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,52] name="input" selfClosing name[1,6] content[52,52] startTag[0,52]
        attributes[0]: Attribute[7,18] name="type" value="text" name[7,11] value[13,17]
        attributes[1]: Attribute[18,22] name="{%if" name[18,22]
        attributes[2]: Attribute[23,33] name="required%}" name[23,33]
        attributes[3]: Attribute[34,51] name="required{%endif%}" name[34,51]
```

## parses: errors

```
warning[18,19]:missing-whitespace-between-attributes warning[0,52]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<input type="text"{%if required%} required{%endif%}>
```

## prints {"mode":"minify"}: code

```
<input type=text {%if required%} required{%endif%}>
```
