## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] attr[29,37|39,51|38,39|51,52]" open[21,53|22,28] text[53,70] close[70,79|72,78] end=79
```

## parses: tree

```
Document[0,79]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,79] name="body" name[16,20] content[21,79] startTag[15,21]
      childNodes: Element[21,79] name="script" name[22,28] content[53,70] startTag[21,53] endTag[70,79]
        attributes: Attribute[29,52] name="language" value=" javascript " name[29,37] value[39,51]
        childNodes: Text[53,70] value="console.log(\"ok\")"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body
  ><script language=" javascript ">console.log("ok")</script></body
>
```

## prints {"mode":"copy"}: code

```
<!doctype html><body><script language=" javascript ">console.log("ok")</script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><script language=" javascript ">console.log("ok")</script></body>
```

## prints {"removeRedundantAttributes":true,"print":"htmlMinify","minimizer":{"asset":"a.html"}}: code

```
<!doctype html><body><script language=" javascript ">console.log("ok")</script></body>
```
