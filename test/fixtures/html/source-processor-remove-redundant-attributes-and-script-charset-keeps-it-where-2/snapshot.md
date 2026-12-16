## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[27,34|36,39|35,36|39,40]" open[21,41|22,26] open[41,48|42,47] text[48,49] close[49,57|51,56] attr[65,72|74,79|73,74|79,80]" attr[81,84|86,90|85,86|90,91]" open[57,92|58,64] close[92,101|94,100] end=101
```

## parses: tree

```
Document[0,101]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,101] name="head" name[16,20] content[21,101] startTag[15,21]
      childNodes[0]: Element[21,41] name="meta" selfClosing name[22,26] content[41,41] startTag[21,41]
        attributes: Attribute[27,40] name="charset" value="gbk" name[27,34] value[36,39]
      childNodes[1]: Element[41,57] name="title" name[42,47] content[48,49] startTag[41,48] endTag[49,57]
        childNodes: Text[48,49] value="t"
      childNodes[2]: Element[57,101] name="script" name[58,64] content[92,92] startTag[57,92] endTag[92,101]
        attributes[0]: Attribute[65,80] name="charset" value="utf-8" name[65,72] value[74,79]
        attributes[1]: Attribute[81,91] name="src" value="a.js" name[81,84] value[86,90]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head
  ><meta charset="gbk" /><title>t</title
  ><script charset="utf-8" src="a.js"></script></head
>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><meta charset=gbk><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><meta charset=gbk><title>t</title><script charset=utf-8 src=a.js></script></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><meta charset="gbk"><title>t</title><script charset="utf-8" src="a.js"></script>
```
