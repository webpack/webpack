## tokenizes: tokens

```
open[0,6|1,5] open[6,16|7,15] open[16,19|17,18] text[19,20] close[20,24|22,23] close[24,35|26,34] close[35,42|37,41] text[42,43] open[43,49|44,48] text[49,50] end=50
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,16] name="head" name[1,5] content[6,16] startTag[0,6]
      childNodes: Element[6,16] name="noscript" name[7,15] content[16,16] startTag[6,16]
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[16,24] name="p" name[17,18] content[19,20] startTag[16,19] endTag[20,24]
        childNodes: Text[19,20] value="x"
      childNodes[1]: Text[42,50] value=" y"
```

## parses: errors

```
warning[0,6]:expected-doctype-but-got-start-tag warning[16,19]:unexpected-inhead-noscript-tag warning[24,35]:unexpected-end-tag warning[35,42]:unexpected-end-tag warning[43,49]:unexpected-start-tag
```

## prints {"mode":"minify"}: code

```
<head><noscript><p>x</p></noscript></head> <body>y</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<noscript><p>x</p></noscript></head> y
```

## prints {"mode":"beautify"}: code

```
<head><noscript><p>x</p></noscript></head> <body>y</body>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,35] name="head" name[1,5] content[6,35] startTag[0,6]
      childNodes: Element[6,35] name="noscript" name[7,15] content[16,24] startTag[6,16] endTag[24,35]
        childNodes: Text[16,24] value="<p>x</p>"
    childNodes[1]: Text[42,43] value=" "
    childNodes[2]: Element[43,50] name="body" name[44,48] content[49,50] startTag[43,49]
      childNodes: Text[49,50] value="y"
```

## parses {"options":{"scripting":true}}: errors

```
warning[0,6]:expected-doctype-but-got-start-tag
```
