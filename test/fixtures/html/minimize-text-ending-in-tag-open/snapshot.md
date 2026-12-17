## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,16] open[16,22|17,21] text[22,23] open[23,29|24,28] open[29,36|30,35] text[36,59] close[59,67|61,66] close[67,74|69,73] text[74,75] open[75,81|76,80] text[81,82] attr[90,96|98,109|97,98|109,110]" open[82,111|83,89] close[111,120|113,119] text[120,121] open[121,126|122,125] warning[129,129]:eof-before-tag-name text[126,129] end=129
```

## parses: tree

```
Document[0,129]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[16,129] name="html" name[17,21] content[22,129] startTag[16,22]
    childNodes[0]: Element[23,67] name="head" name[24,28] content[29,67] startTag[23,29]
      childNodes: Element[29,67] name="title" name[30,35] content[36,59] startTag[29,36] endTag[59,67]
        childNodes: Text[36,59] value="text ending in tag open"
    childNodes[1]: Text[74,75] value="\n"
    childNodes[2]: Element[75,129] name="body" name[76,80] content[81,129] startTag[75,81]
      childNodes[0]: Text[81,82] value="\n"
      childNodes[1]: Element[82,120] name="iframe" name[83,89] content[111,111] startTag[82,111] endTag[111,120]
        attributes: Attribute[90,110] name="srcdoc" value="<div>a</" name[90,96] value[98,109]
      childNodes[2]: Text[120,121] value="\n"
      childNodes[3]: Element[121,129] name="div" name[122,125] content[126,129] startTag[121,126]
        childNodes: Text[126,129] value="b</"
```

## parses: errors

```
warning[129,129]:eof-before-tag-name warning[129,129]:expected-closing-tag-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!doctype html>
<html><head><title>text ending in tag open</title></head>
<body>
<iframe srcdoc="<div>a&lt;/"></iframe>
<div>b&lt;/</div></body></html>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head><title>text ending in tag open</title></head><body>
<iframe srcdoc="<div>a</"></iframe>
<div>b&lt;/</div></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html>
<html>
<head><title>text ending in tag open</title></head>
<body>
<iframe srcdoc="<div>a&lt;/"></iframe>
<div>b</
```
