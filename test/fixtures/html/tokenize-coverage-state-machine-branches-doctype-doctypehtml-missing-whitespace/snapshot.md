## tokenizes: tokens

```
warning[9,10]:missing-whitespace-before-doctype-name doctype[0,14|9,13|-1,-1|-1,-1] end=14
```

## parses: tree

```
Document[0,14]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,10]:missing-whitespace-before-doctype-name
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPEhtml>
```
