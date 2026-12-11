## tokenizes: tokens

```
warning[0,0]:unexpected-null-character text[0,1] open[1,5|2,3|3,4]/ end=5
```

## parses: tree

```
Document[0,5]
  childNodes: Element[1,5] name="a" selfClosing name[2,3] content[5,5] startTag[1,5]
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## parses {"entry":"tokenizeXml","pos":1}: tokens

```
open[1,5|2,3|3,4]/ end=5
```

## prints {"mode":"beautify"}: code

```
<a/>
```

## prints {"mode":"copy"}: code

```
"\u0000<a/>"
```
