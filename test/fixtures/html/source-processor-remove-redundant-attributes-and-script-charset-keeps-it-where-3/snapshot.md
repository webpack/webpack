## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|36,39|35,36|39,40]" open[21,41|22,26] attr[47,54|56,61|55,56|61,62]" open[41,63|42,46] open[63,70|64,69] text[70,71] close[71,79|73,78] attr[87,94|96,101|95,96|101,102]" attr[103,106|108,112|107,108|112,113]" open[79,114|80,86] close[114,123|116,122] end=123
```

## parses: tree

```
Document[0,123]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,123] name="head" name[16,20] content[21,123] startTag[15,21]
      childNodes[0]: Element[21,41] name="meta" selfClosing name[22,26] content[41,41] startTag[21,41]
        attributes: Attribute[27,40] name="charset" value="gbk" name[27,34] value[36,39]
      childNodes[1]: Element[41,63] name="meta" selfClosing name[42,46] content[63,63] startTag[41,63]
        attributes: Attribute[47,62] name="charset" value="utf-8" name[47,54] value[56,61]
      childNodes[2]: Element[63,79] name="title" name[64,69] content[70,71] startTag[63,70] endTag[71,79]
        childNodes: Text[70,71] value="t"
      childNodes[3]: Element[79,123] name="script" name[80,86] content[114,114] startTag[79,114] endTag[114,123]
        attributes[0]: Attribute[87,102] name="charset" value="utf-8" name[87,94] value[96,101]
        attributes[1]: Attribute[103,113] name="src" value="a.js" name[103,106] value[108,112]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta charset="gbk" /><meta charset="utf-8" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=gbk><meta charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta charset=gbk><meta charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta charset="gbk"><meta charset="utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
