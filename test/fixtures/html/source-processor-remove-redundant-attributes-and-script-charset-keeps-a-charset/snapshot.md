## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] attr[21,28|30,35|29,30|35,36]" open[15,37|16,20] attr[45,52|54,57|53,54|57,58]" attr[59,62|64,68|63,64|68,69]" open[37,70|38,44] close[70,79|72,78] end=79
```

## parses: tree

```
Document[0,79]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[15,37] name="meta" selfClosing name[16,20] content[37,37] startTag[15,37]
        attributes: Attribute[21,36] name="charset" value="utf-8" name[21,28] value[30,35]
      childNodes[1]: Element[37,79] name="script" name[38,44] content[70,70] startTag[37,70] endTag[70,79]
        attributes[0]: Attribute[45,58] name="charset" value="gbk" name[45,52] value[54,57]
        attributes[1]: Attribute[59,69] name="src" value="a.js" name[59,62] value[64,68]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><meta charset="utf-8" /><script
  charset="gbk"
  src="a.js"
></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><meta charset=utf-8><script charset=gbk src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><meta charset=utf-8><script charset=gbk src=a.js></script>
```

## prints {"mode":"copy"}: code

```
<!doctype html><meta charset="utf-8"><script charset="gbk" src="a.js"></script>
```
