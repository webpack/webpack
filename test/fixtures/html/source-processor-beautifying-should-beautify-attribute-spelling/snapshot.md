## tokenizes: tokens

```
attr[3,7|9,10|8,9|10,11]' attr[14,20|21,22] open[0,24|1,2] text[24,25] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="a" name[1,2] content[24,25] startTag[0,24] endTag[25,29]
        attributes[0]: Attribute[3,11] name="href" value="x" name[3,7] value[9,10]
        attributes[1]: Attribute[14,22] name="data-y" value="1" name[14,20] value[21,22]
        childNodes: Text[24,25] value="t"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<a href="x" data-y="1">t</a>
```

## prints {"mode":"minify"}: code

```
<a href=x data-y=1>t</a>
```

## prints {"mode":"copy"}: code

```
<A HREF='x'   dATa-Y=1 >t</A>
```
