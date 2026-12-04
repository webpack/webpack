## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,20|20,21]/ open[22,27|23,26] end=27
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Element[15,22] name="math" mathml name[16,20] content[22,22] startTag[15,22]
      childNodes[1]: Element[22,27] name="foo" name[23,26] content[27,27] startTag[22,27]
```

## parses: errors

```
warning[27,27]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html><math/><foo></foo>
```

## prints {"mode":"beautify"}: code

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
      childNodes[1]: Element[22,27] name="foo" name[23,26] content[27,27] startTag[22,27]
```

## parses {"options":{"scripting":true}}: errors

```
warning[27,27]:expected-closing-tag-but-got-eof
```
