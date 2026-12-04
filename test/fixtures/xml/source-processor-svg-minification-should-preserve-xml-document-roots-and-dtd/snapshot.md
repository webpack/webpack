## tokenizes: tokens

```
attr[3,8|10,36|9,10|36,37]" open[0,39|1,2|37,38]/ end=39
```

## parses: tree

```
Document[0,39]
  childNodes: Element[0,39] name="g" selfClosing name[1,2] content[39,39] startTag[0,39]
    attributes: Attribute[3,37] name="xmlns" value="http://www.w3.org/2000/svg" name[3,8] value[10,36]
```

## prints {"xml":true,"mode":"minify"}: code

```
<g xmlns="http://www.w3.org/2000/svg"/>
```
