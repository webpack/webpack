## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] open[31,38|32,37] text[38,41] close[41,49|43,48] close[49,60|51,59] text[60,61] open[61,68|62,67] text[68,69] close[69,77|71,76] close[77,84|79,83] open[84,87|85,86] text[87,88] end=88
```

## parses: tree

```
Document[0,88]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,77] name="head" name[16,20] content[21,77] startTag[15,21]
      childNodes[0]: Element[21,49] name="noscript" name[22,30] content[31,49] startTag[21,31]
        childNodes: Element[31,49] name="style" name[32,37] content[38,41] startTag[31,38] endTag[41,49]
          childNodes: Text[38,41] value="a{}"
      childNodes[1]: Text[60,61] value=" "
      childNodes[2]: Element[61,77] name="title" name[62,67] content[68,69] startTag[61,68] endTag[69,77]
        childNodes: Text[68,69] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[84,88] name="p" name[85,86] content[87,88] startTag[84,87]
        childNodes: Text[87,88] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><noscript><style>a{}</style></noscript> <title>t</title></head
><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript><style>a{}</style></noscript> <title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript><style>a{}</style></noscript> <title>t</title></head><p>x
```
