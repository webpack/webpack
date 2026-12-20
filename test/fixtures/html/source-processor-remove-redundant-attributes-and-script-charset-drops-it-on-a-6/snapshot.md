## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,35|-1,-1] attr[36,43|45,50|44,45|50,51]" attr[52,59|61,64|60,61|64,65]" open[21,66|22,26] open[66,73|67,72] text[73,74] close[74,82|76,81] attr[90,97|99,104|98,99|104,105]" attr[106,109|111,115|110,111|115,116]" open[82,117|83,89] close[117,126|119,125] end=126
```

## parses: tree

```
Document[0,126]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,126] name="head" name[16,20] content[21,126] startTag[15,21]
      childNodes[0]: Element[21,66] name="meta" selfClosing name[22,26] content[66,66] startTag[21,66]
        attributes[0]: Attribute[27,35] name="itemprop" name[27,35]
        attributes[1]: Attribute[36,51] name="charset" value="utf-8" name[36,43] value[45,50]
      childNodes[1]: Element[66,82] name="title" name[67,72] content[73,74] startTag[66,73] endTag[74,82]
        childNodes: Text[73,74] value="t"
      childNodes[2]: Element[82,126] name="script" name[83,89] content[117,117] startTag[82,117] endTag[117,126]
        attributes[0]: Attribute[90,105] name="charset" value="utf-8" name[90,97] value[99,104]
        attributes[1]: Attribute[106,116] name="src" value="a.js" name[106,109] value[111,115]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta itemprop charset="utf-8" charset="gbk" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta itemprop charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta itemprop charset=utf-8><title>t</title><script src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta itemprop charset="utf-8" charset="gbk"><title>t</title><script charset="utf-8" src="a.js"></script>
```
