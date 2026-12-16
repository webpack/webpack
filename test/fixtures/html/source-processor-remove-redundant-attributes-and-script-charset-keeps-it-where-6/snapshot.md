## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,31|33,34|32,33|34,35]" attr[36,43|45,65|44,45|65,66]" open[21,67|22,26] open[67,74|68,73] text[74,75] close[75,83|77,82] attr[91,98|100,105|99,100|105,106]" attr[107,110|112,116|111,112|116,117]" open[83,118|84,90] close[118,127|120,126] end=127
```

## parses: tree

```
Document[0,127]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,127] name="head" name[16,20] content[21,127] startTag[15,21]
      childNodes[0]: Element[21,67] name="meta" selfClosing name[22,26] content[67,67] startTag[21,67]
        attributes[0]: Attribute[27,35] name="name" value="x" name[27,31] value[33,34]
        attributes[1]: Attribute[36,66] name="content" value="<meta charset=utf-8>" name[36,43] value[45,65]
      childNodes[1]: Element[67,83] name="title" name[68,73] content[74,75] startTag[67,74] endTag[75,83]
        childNodes: Text[74,75] value="t"
      childNodes[2]: Element[83,127] name="script" name[84,90] content[118,118] startTag[83,118] endTag[118,127]
        attributes[0]: Attribute[91,106] name="charset" value="utf-8" name[91,98] value[100,105]
        attributes[1]: Attribute[107,117] name="src" value="a.js" name[107,110] value[112,116]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta name="x" content="<meta charset=utf-8>" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta name=x content="<meta charset=utf-8>"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta name=x content="<meta charset=utf-8>"><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta name="x" content="<meta charset=utf-8>"><title>t</title><script charset="utf-8" src="a.js"></script>
```
