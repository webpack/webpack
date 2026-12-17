## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] comment[15,46|19,43|15,19]<!-- open[46,53|47,52] text[53,54] close[54,62|56,61] attr[70,77|79,84|78,79|84,85]" attr[86,89|91,95|90,91|95,96]" open[62,97|63,69] close[97,106|99,105] end=106
```

## parses: tree

```
Document[0,106]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Comment[15,46] value=" <meta charset=\"utf-8\"> "
  childNodes[2]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
      childNodes[0]: Element[46,62] name="title" name[47,52] content[53,54] startTag[46,53] endTag[54,62]
        childNodes: Text[53,54] value="t"
      childNodes[1]: Element[62,106] name="script" name[63,69] content[97,97] startTag[62,97] endTag[97,106]
        attributes[0]: Attribute[70,85] name="charset" value="utf-8" name[70,77] value[79,84]
        attributes[1]: Attribute[86,96] name="src" value="a.js" name[86,89] value[91,95]
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><!-- <meta charset="utf-8"> --><title>t</title><script
  charset="utf-8"
  src="a.js"
></script>
```

## prints {"mode":"minify"}: code

```
<!doctype html><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"minify","removeRedundantAttributes":"smart"}: code

```
<!doctype html><title>t</title><script charset=utf-8 src=a.js></script>
```

## prints {"mode":"copy"}: code

```
<!doctype html><!-- <meta charset="utf-8"> --><title>t</title><script charset="utf-8" src="a.js"></script>
```
