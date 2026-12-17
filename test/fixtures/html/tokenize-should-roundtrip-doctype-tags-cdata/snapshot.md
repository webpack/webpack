## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] warning[27,36]:cdata-in-html-content comment[27,43|29,42|27,29]<! close[43,50|45,49] close[50,57|52,56] end=57
```

## parses: tree

```
Document[0,57]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,57] name="html" name[16,20] content[21,50] startTag[15,21] endTag[50,57]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,57] name="body" name[22,26] content[27,57] startTag[21,27]
      childNodes: Comment[27,43] value="[CDATA[data]]"
```

## parses: errors

```
warning[27,36]:cdata-in-html-content
```

## prints {"mode":"beautify"}: code

```
<!doctype html><html><body><![CDATA[data]]></body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body></body></html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><html><body><![CDATA[data]]></body></html>
```
