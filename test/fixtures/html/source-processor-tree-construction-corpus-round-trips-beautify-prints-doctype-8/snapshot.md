## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,22|16,21] text[22,25] comment[25,35|29,32|25,29]<!-- end=35
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[22,25] value="abc"
      childNodes[1]: Element[15,35] name="table" name[16,21] content[22,35] startTag[15,22]
        childNodes: Comment[25,35] value="foo"
```

## parses: errors

```
warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[35,35]:expected-closing-tag-but-got-eof
```

## prints {"mode":"minify"}: code

```
<!doctype html>abc<table></table>
```

## prints {"mode":"beautify"}: code

```
<!doctype html>abc<table><!--foo--></table>
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes[0]: Text[22,25] value="abc"
      childNodes[1]: Element[15,35] name="table" name[16,21] content[22,35] startTag[15,22]
        childNodes: Comment[25,35] value="foo"
```

## parses {"options":{"scripting":true}}: errors

```
warning[22,23]:unexpected-character-implies-table-voodoo warning[23,24]:unexpected-character-implies-table-voodoo warning[24,25]:unexpected-character-implies-table-voodoo warning[35,35]:expected-closing-tag-but-got-eof
```
