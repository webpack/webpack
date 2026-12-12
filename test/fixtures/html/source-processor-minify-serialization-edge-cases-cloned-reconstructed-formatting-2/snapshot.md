## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" open[0,9|1,2] open[9,12|10,11] text[12,13] close[13,17|15,16] text[17,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,9] name="b" name[1,2] content[9,9] startTag[0,9]
        attributes: Attribute[3,8] name="x" value="1" name[3,4] value[6,7]
      childNodes[1]: Element[9,22] name="p" name[10,11] content[12,18] startTag[9,12] endTag[18,22]
        childNodes[0]: Element[0,17] name="b"
          attributes: Attribute[-1,-1] name="x" value="1"
          childNodes: Text[12,13] value="x"
        childNodes[1]: Text[17,18] value="y"
```

## parses: errors

```
warning[0,9]:expected-doctype-but-got-start-tag warning[13,17]:adoption-agency-1.3
```

## prints {"mode":"beautify"}: code

```
<b x="1"></b><p><b x="1">x</b>y</p>
```

## prints {"mode":"minify"}: code

```
<b x=1></b><p><b x=1>x</b>y
```

## prints {"mode":"copy"}: code

```
<b x="1"><p>x</b>y</p>
```
