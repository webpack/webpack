## tokenizes: tokens

```
attr[3,5|6,11] open[0,12|1,2] attr[15,17|18,23] open[12,24|13,14] attr[27,29|30,35] open[24,36|25,26] attr[39,41|42,47] open[36,48|37,38] text[48,49] end=49
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="b" name[1,2] content[12,49] startTag[0,12]
        attributes: Attribute[3,11] name="id" value="&" name[3,5] value[6,11]
        childNodes: Element[12,49] name="b" name[13,14] content[24,49] startTag[12,24]
          attributes: Attribute[15,23] name="id" value="&" name[15,17] value[18,23]
          childNodes: Element[24,49] name="b" name[25,26] content[36,49] startTag[24,36]
            attributes: Attribute[27,35] name="id" value="&" name[27,29] value[30,35]
            childNodes: Element[36,49] name="b" name[37,38] content[48,49] startTag[36,48]
              attributes: Attribute[39,47] name="id" value="&" name[39,41] value[42,47]
              childNodes: Text[48,49] value="c"
```

## parses: errors

```
warning[0,12]:expected-doctype-but-got-start-tag warning[49,49]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b id=&><b id=&><b id=&><b id=&>c</b></b></b></b>
```

## prints {"mode":"beautify"}: code

```
<b id=&amp;><b id=&amp;><b id=&amp;><b id=&amp;>c</b></b></b></b>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,49] name="b" name[1,2] content[12,49] startTag[0,12]
        attributes: Attribute[3,11] name="id" value="&" name[3,5] value[6,11]
        childNodes: Element[12,49] name="b" name[13,14] content[24,49] startTag[12,24]
          attributes: Attribute[15,23] name="id" value="&" name[15,17] value[18,23]
          childNodes: Element[24,49] name="b" name[25,26] content[36,49] startTag[24,36]
            attributes: Attribute[27,35] name="id" value="&" name[27,29] value[30,35]
            childNodes: Element[36,49] name="b" name[37,38] content[48,49] startTag[36,48]
              attributes: Attribute[39,47] name="id" value="&" name[39,41] value[42,47]
              childNodes: Text[48,49] value="c"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,12]:expected-doctype-but-got-start-tag warning[49,49]:expected-closing-tag-but-got-eof
```
