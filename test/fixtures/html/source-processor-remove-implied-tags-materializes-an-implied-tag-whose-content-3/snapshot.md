## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] text[21,22] open[22,25|23,24] text[25,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,26] name="body" name[16,20] content[21,26] startTag[15,21]
      childNodes[0]: Text[21,22] value=" "
      childNodes[1]: Element[22,26] name="p" name[23,24] content[25,26] startTag[22,25]
        childNodes: Text[25,26] value="x"
```

## prints {"mode":"beautify"}: code

```
<!doctype html><body> <p>x</p></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body> <p>x</body>
```

## prints {"mode":"minify","removeImpliedTags":true}: code

```
<!doctype html><body> <p>x
```

## prints {"mode":"copy"}: code

```
<!doctype html><body> <p>x
```
