## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] comment[21,43|22,42|21,22]< text[43,45] attr[48,49|51,52|50,51|52,53]" open[45,54|46,47] text[54,55] close[55,59|57,58] warning[63,64]:invalid-first-character-of-tag-name text[59,66] attr[72,79|81,86|80,81|86,87]" open[66,88|67,71] open[88,95|89,94] text[95,96] close[96,104|98,103] attr[112,119|121,126|120,121|126,127]" attr[128,131|133,137|132,133|137,138]" open[104,139|105,111] close[139,148|141,147] end=148
```

## parses: tree

```
Document[0,148]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,43] name="head" name[16,20] content[21,43] startTag[15,21]
      childNodes: ProcessingInstruction[21,43] name="x" value="<meta charset=gbk"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[43,45] value="?>"
      childNodes[1]: Element[45,59] name="p" name[46,47] content[54,55] startTag[45,54] endTag[55,59]
        attributes: Attribute[48,53] name="a" value="1" name[48,49] value[51,52]
        childNodes: Text[54,55] value="x"
      childNodes[2]: Text[59,66] value=" a < b "
      childNodes[3]: Element[66,88] name="meta" selfClosing name[67,71] content[88,88] startTag[66,88]
        attributes: Attribute[72,87] name="charset" value="utf-8" name[72,79] value[81,86]
      childNodes[4]: Element[88,104] name="title" name[89,94] content[95,96] startTag[88,95] endTag[96,104]
        childNodes: Text[95,96] value="t"
      childNodes[5]: Element[104,148] name="script" name[105,111] content[139,139] startTag[104,139] endTag[139,148]
        attributes[0]: Attribute[112,127] name="charset" value="utf-8" name[112,119] value[121,126]
        attributes[1]: Attribute[128,138] name="src" value="a.js" name[128,131] value[133,137]
```

## parses: errors

```
warning[63,64]:invalid-first-character-of-tag-name
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head><?x <meta charset=gbk></head>?><p a="1">x</p> a < b <meta
  charset="utf-8"
/><title>t</title><script charset="utf-8" src="a.js"></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><?x <meta charset=gbk></head>?><p a=1>x</p> a < b <meta charset=utf-8><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><head><?x <meta charset=gbk></head>?><p a=1>x</p> a < b <meta charset=utf-8><title>t</title><script src=a.js></script>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head><?x <meta charset=gbk>?><p a="1">x</p> a < b <meta charset="utf-8"><title>t</title><script charset="utf-8" src="a.js"></script>
```
