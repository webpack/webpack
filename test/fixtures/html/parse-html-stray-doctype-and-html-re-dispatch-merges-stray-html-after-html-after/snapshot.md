## tokenizes: tokens

```
open[0,3|1,2] text[3,4] close[4,8|6,7] close[8,15|10,14] attr[21,25|27,28|26,27|28,29]' open[15,30|16,20] end=30
```

## parses: tree

```
Document[0,30]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Element[0,8] name="p" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
        childNodes: Text[3,4] value="x"
    attributes: Attribute[21,29] name="lang" value="z" name[21,25] value[27,28]
```

## parses: errors

```
warning[0,3]:expected-doctype-but-got-start-tag warning[15,30]:non-html-root
```

## prints {"mode":"beautify"}: code

```
<html lang="z"><p>x</p></html>
```

## prints {"mode":"minify"}: code

```
<html lang=z><p>x</html>
```

## prints {"mode":"copy"}: code

```
<p>x</p></html><html lang='z'>
```
