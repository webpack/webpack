## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] attr[37,40|41,42] attr[43,47|48,49] open[31,50|32,36] comment[50,60|54,57|50,54]<!-- close[60,71|62,70] text[71,72] open[72,79|73,78] text[79,80] close[80,88|82,87] close[88,95|90,94] open[95,98|96,97] text[98,99] end=99
```

## parses: tree

```
Document[0,99]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,88] name="head" name[16,20] content[21,88] startTag[15,21]
      childNodes[0]: Element[21,60] name="noscript" name[22,30] content[31,60] startTag[21,31]
        childNodes[0]: Element[31,50] name="link" selfClosing name[32,36] content[50,50] startTag[31,50]
          attributes[0]: Attribute[37,42] name="rel" value="a" name[37,40] value[41,42]
          attributes[1]: Attribute[43,49] name="href" value="b" name[43,47] value[48,49]
        childNodes[1]: Comment[50,60] value=" c "
      childNodes[1]: Text[71,72] value=" "
      childNodes[2]: Element[72,88] name="title" name[73,78] content[79,80] startTag[72,79] endTag[80,88]
        childNodes: Text[79,80] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[95,99] name="p" name[96,97] content[98,99] startTag[95,98]
        childNodes: Text[98,99] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><link rel=a href=b><!-- c --></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><link rel=a href=b><!-- c --></noscript><title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><link rel=a href=b><!-- c --></noscript> <title>t</title></head><p>x
```
