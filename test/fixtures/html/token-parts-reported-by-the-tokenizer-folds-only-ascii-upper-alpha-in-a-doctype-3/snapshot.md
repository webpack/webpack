## tokenizes: tokens

```
warning[9,10]:missing-whitespace-before-doctype-name doctype[0,11|9,10|-1,-1|-1,-1] end=11
```

## parses: tree

```
Document[0,11]
  childNodes[0]: Doctype[0,11] name="İ"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[9,10]:missing-whitespace-before-doctype-name warning[0,11]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPEİ>
```
