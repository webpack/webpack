## tokenizes: tokens

```
attr[3,4|6,7|5,6|7,8]" attr[9,10|-1,-1] open[0,11|1,2] open[11,15|12,14] open[15,25|16,24] open[25,28|26,27] text[28,29] close[29,33|31,32] close[33,44|35,43] end=44
```

## parses: tree

```
Document[0,44]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,44] name="p" name[1,2] content[11,44] startTag[0,11]
        attributes[0]: Attribute[3,8] name="a" value="1" name[3,4] value[6,7]
        attributes[1]: Attribute[9,10] name="b" name[9,10]
        childNodes[0]: Element[11,15] name="br" selfClosing name[12,14] content[15,15] startTag[11,15]
        childNodes[1]: Element[15,44] name="template" name[16,24] content[25,33] startTag[15,25] endTag[33,44]
          content: DocumentFragment[0,0]
            childNodes: Element[25,33] name="i" name[26,27] content[28,29] startTag[25,28] endTag[29,33]
              childNodes: Text[28,29] value="t"
```

## parses: errors

```
warning[0,11]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<p a="1" b><br /><template><i>t</i></template></p>
```

## prints {"mode":"minify"}: code

```
<p a=1 b><br><template><i>t</i></template>
```

## prints {"mode":"copy"}: code

```
<p a="1" b><br><template><i>t</i></template>
```
