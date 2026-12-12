## tokenizes: tokens

```
attr[5,11|-1,-1] attr[14,19|21,22|20,21|22,23]' open[0,24|1,2] text[24,25] close[25,29|27,28] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,29] name="p" name[1,2] content[24,25] startTag[0,24] endTag[25,29]
        attributes[0]: Attribute[5,11] name="hidden" name[5,11]
        attributes[1]: Attribute[14,23] name="class" value="x" name[14,19] value[21,22]
        childNodes: Text[24,25] value="t"
```

## parses: errors

```
warning[0,24]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p hidden class='x'>t</p>
```

## prints {"mode":"minify"}: code

```
<p hidden class=x>t
```

## prints {"mode":"copy"}: code

```
<p   hidden   class='x'>t</p>
```
