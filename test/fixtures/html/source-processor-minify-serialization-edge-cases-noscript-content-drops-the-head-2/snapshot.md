## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] warning[41,42]:incorrectly-closed-comment comment[31,42|35,38|31,35]<!-- comment[42,49|46,46|42,46]<!-- attr[55,58|59,60] attr[61,65|66,67] open[49,68|50,54] close[68,79|70,78] text[79,80] open[80,87|81,86] text[87,88] close[88,96|90,95] close[96,103|98,102] open[103,106|104,105] text[106,107] end=107
```

## parses: tree

```
Document[0,107]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,96] name="head" name[16,20] content[21,96] startTag[15,21]
      childNodes[0]: Element[21,68] name="noscript" name[22,30] content[31,68] startTag[21,31]
        childNodes[0]: Comment[31,42] value=" a "
        childNodes[1]: Comment[42,49]
        childNodes[2]: Element[49,68] name="link" selfClosing name[50,54] content[68,68] startTag[49,68]
          attributes[0]: Attribute[55,60] name="rel" value="a" name[55,58] value[59,60]
          attributes[1]: Attribute[61,67] name="href" value="b" name[61,65] value[66,67]
      childNodes[1]: Text[79,80] value=" "
      childNodes[2]: Element[80,96] name="title" name[81,86] content[87,88] startTag[80,87] endTag[88,96]
        childNodes: Text[87,88] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[103,107] name="p" name[104,105] content[106,107] startTag[103,106]
        childNodes: Text[106,107] value="x"
```

## parses: errors

```
warning[41,42]:incorrectly-closed-comment
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript
    ><!-- a --!><!----><link rel=a href=b></noscript
  > <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><!-- a --!><!----><link rel=a href=b></noscript><title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><!-- a --!><!----><link rel=a href=b></noscript> <title>t</title></head><p>x
```
