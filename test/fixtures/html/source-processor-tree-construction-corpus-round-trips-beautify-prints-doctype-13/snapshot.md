## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] text[15,18] open[18,25|19,24] comment[25,35|29,32|25,29]<!-- close[35,43|37,42] end=43
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[15,18] value="abc"
      childNodes[1]: Element[18,43] name="table" name[19,24] content[25,35] startTag[18,25] endTag[35,43]
        childNodes: Comment[25,35] value="foo"
```

## prints {"mode":"minify"}: code

```
<!doctype html>abc<table></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[15,18] value="abc"
      childNodes[1]: Element[18,43] name="table" name[19,24] content[25,35] startTag[18,25] endTag[35,43]
        childNodes: Comment[25,35] value="foo"
```
