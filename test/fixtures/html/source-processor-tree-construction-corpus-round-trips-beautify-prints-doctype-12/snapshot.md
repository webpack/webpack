## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,20|20,21]/ open[22,27|23,26] close[27,33|29,32] end=33
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,22] name="math" mathml name[16,20] content[22,22] startTag[15,22]
      childNodes[1]: Element[22,33] name="foo" name[23,26] content[27,27] startTag[22,27] endTag[27,33]
```

## prints {"mode":"minify"}: code

```
<!doctype html><math/><foo></foo>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,22] name="math" mathml name[16,20] content[22,22] startTag[15,22]
      childNodes[1]: Element[22,33] name="foo" name[23,26] content[27,27] startTag[22,27] endTag[27,33]
```
