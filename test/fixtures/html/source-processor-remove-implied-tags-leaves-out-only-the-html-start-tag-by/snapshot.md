## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,34|28,33] text[34,35] close[35,43|37,42] close[43,50|45,49] open[50,56|51,55] open[56,60|57,59] open[60,64|61,63] text[64,65] close[65,70|67,69] close[70,75|72,74] close[75,82|77,81] close[82,89|84,88] end=89
```

## parses: tree

```
Document[0,89]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,89] name="html" name[16,20] content[21,82] startTag[15,21] endTag[82,89]
    childNodes[0]: Element[21,43] name="head" name[22,26] content[27,43] startTag[21,27]
      childNodes: Element[27,43] name="title" name[28,33] content[34,35] startTag[27,34] endTag[35,43]
        childNodes: Text[34,35] value="t"
    childNodes[1]: Element[50,89] name="body" name[51,55] content[56,89] startTag[50,56]
      childNodes: Element[56,75] name="ul" name[57,59] content[60,70] startTag[56,60] endTag[70,75]
        childNodes: Element[60,70] name="li" name[61,63] content[64,65] startTag[60,64] endTag[65,70]
          childNodes: Text[64,65] value="a"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head><title>t</title></head
  ><body><ul><li>a</li></ul></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>t</title></head><body><ul><li>a</ul></body></html>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<!doctype html><title>t</title><ul><li>a</ul>
```

## prints {"mode":"minify","removeImpliedTags":"smart"}: code

```
<!doctype html><head><title>t</title></head><body><ul><li>a</ul></body></html>
```

## prints {"mode":"minify","removeImpliedTags":false}: code

```
<!doctype html><html><head><title>t</title></head><body><ul><li>a</ul></body></html>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<!doctype html><title>t</title><ul><li>a</ul>
```

## prints {"mode":"copy"}: code

```
<!doctype html><html><head><title>t</title></head><body><ul><li>a</li></ul></body></html>
```
