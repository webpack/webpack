## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] attr[36,39|40,45] open[31,46|32,35] close[46,57|48,56] open[57,64|58,63] text[64,65] close[65,73|67,72] close[73,80|75,79] open[80,83|81,82] text[83,85] end=85
```

## parses: tree

```
Document[0,85]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,31] name="head" name[16,20] content[21,31] startTag[15,21]
      childNodes: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,46] name="img" selfClosing name[32,35] content[46,46] startTag[31,46]
        attributes: Attribute[36,45] name="src" value="x.gif" name[36,39] value[40,45]
      childNodes[1]: Element[57,73] name="title" name[58,63] content[64,65] startTag[57,64] endTag[65,73]
        childNodes: Text[64,65] value="t"
      childNodes[2]: Element[80,85] name="p" name[81,82] content[83,85] startTag[80,83]
        childNodes: Text[83,85] value="hi"
```

## parses: errors

```
warning[31,46]:unexpected-inhead-noscript-tag warning[46,57]:unexpected-end-tag warning[73,80]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><img src=x.gif></noscript
  ><title>t</title></head
><p>hi</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><img src=x.gif></noscript><title>t</title></head><p>hi
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><img src=x.gif></noscript><title>t</title></head><p>hi
```
