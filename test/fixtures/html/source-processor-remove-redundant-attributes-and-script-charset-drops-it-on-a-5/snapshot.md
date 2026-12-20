## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|36,41|35,36|41,42]' open[21,43|22,26] open[43,50|44,49] text[50,51] close[51,59|53,58] attr[67,74|76,81|75,76|81,82]" attr[83,86|88,92|87,88|92,93]" open[59,94|60,66] close[94,103|96,102] end=103
```

## parses: tree

```
Document[0,103]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,103] name="head" name[16,20] content[21,103] startTag[15,21]
      childNodes[0]: Element[21,43] name="meta" selfClosing name[22,26] content[43,43] startTag[21,43]
        attributes: Attribute[27,42] name="charset" value="utf-8" name[27,34] value[36,41]
      childNodes[1]: Element[43,59] name="title" name[44,49] content[50,51] startTag[43,50] endTag[51,59]
        childNodes: Text[50,51] value="t"
      childNodes[2]: Element[59,103] name="script" name[60,66] content[94,94] startTag[59,94] endTag[94,103]
        attributes[0]: Attribute[67,82] name="charset" value="utf-8" name[67,74] value[76,81]
        attributes[1]: Attribute[83,93] name="src" value="a.js" name[83,86] value[88,92]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta charset="utf-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta charset=utf-8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta charset='utf-8'><title>t</title><script charset="utf-8" src="a.js"></script>
```
