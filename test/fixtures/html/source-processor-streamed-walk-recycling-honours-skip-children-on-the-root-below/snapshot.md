## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] open[27,30|28,29] text[30,31] close[31,35|33,34] close[35,42|37,41] close[42,49|44,48] end=49
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[15,49] name="html" name[16,20] content[21,42] startTag[15,21] endTag[42,49]
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[21,49] name="body" name[22,26] content[27,49] startTag[21,27]
      childNodes: Element[27,35] name="p" name[28,29] content[30,31] startTag[27,30] endTag[31,35]
        childNodes: Text[30,31] value="a"
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><p>a</body></html>
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"skipRoot"},"check":{"fixture":"logged"}}: visits

```
+doc
-doc
```

## parses {"entry":"SourceProcessor","visit":{"fixture":"skipRoot"},"check":{"fixture":"logged"}}: check

```
{"asserted":[["+doc","-doc"]]}
```
