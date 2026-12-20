## tokenizes: tokens

```
attr[9,15|17,20|16,17|20,21]" attr[22,28|30,33|29,30|33,34]" open[0,35|1,8] text[35,36] close[36,46|38,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,46] name="marquee" name[1,8] content[35,36] startTag[0,35] endTag[36,46]
        attributes[0]: Attribute[9,21] name="hspace" value="007" name[9,15] value[17,20]
        attributes[1]: Attribute[22,34] name="vspace" value="008" name[22,28] value[30,33]
        childNodes: Text[35,36] value="x"
```

## parses: errors

```
warning[0,35]:expected-doctype-but-got-start-tag
```

## prints {"mode":"beautify"}: code

```
<marquee hspace="007" vspace="008">x</marquee>
```

## prints {"mode":"minify"}: code

```
<marquee hspace=7 vspace=8>x</marquee>
```
