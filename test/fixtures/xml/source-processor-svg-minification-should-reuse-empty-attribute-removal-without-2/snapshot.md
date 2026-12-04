## tokenizes: tokens

```
attr[6,11|13,13|12,13|13,14]" attr[15,17|19,19|18,19|19,20]" attr[21,26|28,28|27,28|28,29]" open[0,31|1,5|29,30]/ end=31
```

## parses: tree

```
Document[0,31]
  childNodes: Element[0,31] name="root" selfClosing name[1,5] content[31,31] startTag[0,31]
    attributes[0]: Attribute[6,14] name="class" name[6,11] value[13,13]
    attributes[1]: Attribute[15,20] name="id" name[15,17] value[19,19]
    attributes[2]: Attribute[21,29] name="style" name[21,26] value[28,28]
```

## prints {"xml":true,"mode":"minify"}: code

```
<root class="" id="" style=""/>
```
