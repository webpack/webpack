## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] attr[36,39|40,41] open[31,42|32,35] close[42,53|44,52] text[53,54] open[54,61|55,60] text[61,62] close[62,70|64,69] close[70,77|72,76] open[77,80|78,79] text[80,81] end=81
```

## parses: tree

```
Document[0,81]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,31] name="head" name[16,20] content[21,31] startTag[15,21]
      childNodes: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[31,42] name="img" selfClosing name[32,35] content[42,42] startTag[31,42]
        attributes: Attribute[36,41] name="src" value="x" name[36,39] value[40,41]
      childNodes[1]: Text[53,54] value=" "
      childNodes[2]: Element[54,70] name="title" name[55,60] content[61,62] startTag[54,61] endTag[62,70]
        childNodes: Text[61,62] value="t"
      childNodes[3]: Element[77,81] name="p" name[78,79] content[80,81] startTag[77,80]
        childNodes: Text[80,81] value="x"
```

## parses: errors

```
warning[31,42]:unexpected-inhead-noscript-tag warning[42,53]:unexpected-end-tag warning[70,77]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><img src=x></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><img src=x></noscript> <title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><img src=x></noscript> <title>t</title></head><p>x
```
