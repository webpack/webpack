## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] attr[37,44|45,46] open[31,47|32,36] close[47,58|49,57] text[58,59] open[59,66|60,65] text[66,67] close[67,75|69,74] close[75,82|77,81] open[82,85|83,84] text[85,86] end=86
```

## parses: tree

```
Document[0,86]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,75] name="head" name[16,20] content[21,75] startTag[15,21]
      childNodes[0]: Element[21,47] name="noscript" name[22,30] content[31,47] startTag[21,31]
        childNodes: Element[31,47] name="meta" selfClosing name[32,36] content[47,47] startTag[31,47]
          attributes: Attribute[37,46] name="charset" value="x" name[37,44] value[45,46]
      childNodes[1]: Text[58,59] value=" "
      childNodes[2]: Element[59,75] name="title" name[60,65] content[66,67] startTag[59,66] endTag[67,75]
        childNodes: Text[66,67] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[82,86] name="p" name[83,84] content[85,86] startTag[82,85]
        childNodes: Text[85,86] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><META charset=x></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><META charset=x></noscript><title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><META charset=x></noscript> <title>t</title></head><p>x
```
