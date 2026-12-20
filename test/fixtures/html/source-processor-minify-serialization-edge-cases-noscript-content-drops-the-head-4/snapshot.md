## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,31|22,30] close[31,42|33,41] text[42,43] open[43,50|44,49] text[50,51] close[51,59|53,58] close[59,66|61,65] open[66,69|67,68] text[69,70] end=70
```

## parses: tree

```
Document[0,70]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,59] name="head" name[16,20] content[21,59] startTag[15,21]
      childNodes[0]: Element[21,31] name="noscript" name[22,30] content[31,31] startTag[21,31]
      childNodes[1]: Text[42,43] value=" "
      childNodes[2]: Element[43,59] name="title" name[44,49] content[50,51] startTag[43,50] endTag[51,59]
        childNodes: Text[50,51] value="t"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[66,70] name="p" name[67,68] content[69,70] startTag[66,69]
        childNodes: Text[69,70] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head><noscript></noscript> <title>t</title></head><p>x</p>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><noscript></noscript><title>t</title></head><p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><noscript></noscript> <title>t</title></head><p>x
```
