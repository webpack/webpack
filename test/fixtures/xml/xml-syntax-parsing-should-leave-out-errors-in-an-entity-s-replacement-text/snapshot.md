## tokenizes: tokens

```
doctype[0,42|10,14|-1,-1|-1,-1|16,40] open[42,48|43,47] text[48,55] close[55,62|57,61] end=62
```

## parses: tree

```
Document[0,62]
  childNodes[0]: Doctype[0,42] name="root"
  childNodes[1]: Element[42,62] name="root" name[43,47] content[48,55] startTag[42,48] endTag[55,62]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE root [<!ENTITY value "<child">]><root>&value;</root>
```
