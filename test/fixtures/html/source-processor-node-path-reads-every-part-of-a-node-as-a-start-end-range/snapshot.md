## tokenizes: tokens

```
attr[5,7|8,9] open[0,10|1,4] text[10,11] close[11,17|13,16] open[17,20|18,19] text[20,21] open[21,25|22,24] open[25,28|26,27] text[28,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,17] name="div" name[1,4] content[10,11] startTag[0,10] endTag[11,17]
        attributes: Attribute[5,9] name="id" value="a" name[5,7] value[8,9]
        childNodes: Text[10,11] value="x"
      childNodes[1]: Element[17,25] name="p" name[18,19] content[20,25] startTag[17,20]
        childNodes[0]: Text[20,21] value="y"
        childNodes[1]: Element[21,25] name="br" selfClosing name[22,24] content[25,25] startTag[21,25]
      childNodes[2]: Element[25,29] name="p" name[26,27] content[28,29] startTag[25,28]
        childNodes: Text[28,29] value="z"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<div id="a">x</div><p>y<br /></p><p>z</p>
```

## prints {"mode":"minify"}: code

```
<div id=a>x</div><p>y<br><p>z
```

## prints {"mode":"copy"}: code

```
<div id=a>x</div><p>y<br><p>z
```
