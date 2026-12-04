## tokenizes: tokens

```
attr[3,4|-1,-1] open[0,5|1,2] attr[8,9|-1,-1] open[5,10|6,7] attr[13,14|-1,-1] open[10,15|11,12] attr[18,19|-1,-1] open[15,20|16,17] text[20,21] close[21,25|23,24] close[25,29|27,28] close[29,33|31,32] close[33,37|35,36] attr[40,41|42,43] open[37,44|38,39] attr[47,48|49,51] open[44,52|45,46] attr[55,56|57,58] open[52,59|53,54] text[59,60] end=60
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,33] name="b" name[1,2] content[5,29] startTag[0,5] endTag[29,33]
        attributes: Attribute[3,4] name="x" name[3,4]
        childNodes: Element[5,33] name="b" name[6,7] content[10,29] startTag[5,10] endTag[29,33]
          attributes: Attribute[8,9] name="x" name[8,9]
          childNodes: Element[10,29] name="b" name[11,12] content[15,25] startTag[10,15] endTag[25,29]
            attributes: Attribute[13,14] name="x" name[13,14]
            childNodes: Element[15,25] name="b" name[16,17] content[20,21] startTag[15,20] endTag[21,25]
              attributes: Attribute[18,19] name="x" name[18,19]
              childNodes: Text[20,21] value="a"
      childNodes[1]: Element[37,60] name="i" name[38,39] content[44,60] startTag[37,44]
        attributes: Attribute[40,43] name="y" value="a" name[40,41] value[42,43]
        childNodes: Element[44,60] name="i" name[45,46] content[52,60] startTag[44,52]
          attributes: Attribute[47,51] name="y" value="ab" name[47,48] value[49,51]
          childNodes: Element[52,60] name="i" name[53,54] content[59,60] startTag[52,59]
            attributes: Attribute[55,58] name="y" value="a" name[55,56] value[57,58]
            childNodes: Text[59,60] value="b"
```

## parses: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[60,60]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<b x><b x><b x><b x>a</b></b></b></b><i y=a><i y=ab><i y=a>b</i></i></i>
```

## prints {"mode":"beautify"}: code

```
<b x><b x><b x><b x>a</b></b></b></b><i y=a><i y=ab><i y=a>b</i></i></i>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[0,33] name="b" name[1,2] content[5,29] startTag[0,5] endTag[29,33]
        attributes: Attribute[3,4] name="x" name[3,4]
        childNodes: Element[5,33] name="b" name[6,7] content[10,29] startTag[5,10] endTag[29,33]
          attributes: Attribute[8,9] name="x" name[8,9]
          childNodes: Element[10,29] name="b" name[11,12] content[15,25] startTag[10,15] endTag[25,29]
            attributes: Attribute[13,14] name="x" name[13,14]
            childNodes: Element[15,25] name="b" name[16,17] content[20,21] startTag[15,20] endTag[21,25]
              attributes: Attribute[18,19] name="x" name[18,19]
              childNodes: Text[20,21] value="a"
      childNodes[1]: Element[37,60] name="i" name[38,39] content[44,60] startTag[37,44]
        attributes: Attribute[40,43] name="y" value="a" name[40,41] value[42,43]
        childNodes: Element[44,60] name="i" name[45,46] content[52,60] startTag[44,52]
          attributes: Attribute[47,51] name="y" value="ab" name[47,48] value[49,51]
          childNodes: Element[52,60] name="i" name[53,54] content[59,60] startTag[52,59]
            attributes: Attribute[55,58] name="y" value="a" name[55,56] value[57,58]
            childNodes: Text[59,60] value="b"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,5]:expected-doctype-but-got-start-tag warning[60,60]:expected-closing-tag-but-got-eof
```
