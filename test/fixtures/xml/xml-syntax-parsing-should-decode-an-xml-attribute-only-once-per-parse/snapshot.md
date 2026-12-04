## tokenizes: tokens

```
attr[6,11|13,17|12,13|17,18]" open[0,20|1,5|18,19]/ end=20
```

## parses: tree

```
Document[0,20]
  childNodes: Element[0,20] name="root" selfClosing name[1,5] content[20,20] startTag[0,20]
    attributes: Attribute[6,18] name="value" value="next" name[6,11] value[13,17]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root value="next"/>
```
