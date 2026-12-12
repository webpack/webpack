## tokenizes: tokens

```
warning[12,13]:invalid-character-sequence-after-doctype-name doctype[0,18|10,11|-1,-1|-1,-1]! end=18
```

## parses: tree

```
Document[0,18]
  childNodes[0]: Doctype[0,18] name="x"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[12,13]:invalid-character-sequence-after-doctype-name warning[0,18]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE x bogus>
```

## prints {"mode":"minify"}: code

```
<!doctype x bogus>
```
