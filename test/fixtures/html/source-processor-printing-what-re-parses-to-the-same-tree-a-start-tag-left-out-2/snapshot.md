## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,27|22,26] text[27,28] end=28
```

## parses: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,28] name="body" name[16,20] content[21,28] startTag[15,21]
      childNodes[0]: Element[21,27] name="base" selfClosing name[22,26] content[27,27] startTag[21,27]
      childNodes[1]: Text[27,28] value="A"
```

## prints {"mode":"minify"}: code

```
<!doctype html><body><base>A</body>
```

## prints {"mode":"minify","removeImpliedTags":"all"}: code

```
<!doctype html><body><base>A
```

## parses {"options":{"scripting":true}}: tree

```
Document[0,0]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,28] name="body" name[16,20] content[21,28] startTag[15,21]
      childNodes[0]: Element[21,27] name="base" selfClosing name[22,26] content[27,27] startTag[21,27]
      childNodes[1]: Text[27,28] value="A"
```
