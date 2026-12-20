## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] attr[33,40|42,47|41,42|47,48]" open[27,49|28,32] open[49,56|50,55] text[56,57] close[57,65|59,64] close[65,72|67,71] open[72,78|73,77] open[78,82|79,81] text[82,84] close[84,89|86,88] close[89,96|91,95] close[96,103|98,102] end=103
```

## parses: tree

```
Document[0,103]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,103] name="html" name[16,20] content[21,96] startTag[15,21] endTag[96,103]
    childNodes[0]: Element[21,65] name="head" name[22,26] content[27,65] startTag[21,27]
      childNodes[0]: Element[27,49] name="meta" selfClosing name[28,32] content[49,49] startTag[27,49]
        attributes: Attribute[33,48] name="charset" value="utf-8" name[33,40] value[42,47]
      childNodes[1]: Element[49,65] name="title" name[50,55] content[56,57] startTag[49,56] endTag[57,65]
        childNodes: Text[56,57] value="T"
    childNodes[1]: Element[72,103] name="body" name[73,77] content[78,103] startTag[72,78]
      childNodes: Element[78,89] name="h1" name[79,81] content[82,84] startTag[78,82] endTag[84,89]
        childNodes: Text[82,84] value="Hi"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html
  ><head><meta charset="utf-8" /><title>T</title></head
  ><body><h1>Hi</h1></body></html
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>T</title></head><body><h1>Hi</h1></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><head><meta charset="utf-8"><title>T</title></head><body><h1>Hi</h1></body></html>
```
