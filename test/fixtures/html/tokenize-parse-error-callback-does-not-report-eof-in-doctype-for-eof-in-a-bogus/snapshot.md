## tokenizes: tokens

```
warning[12,13]:invalid-character-sequence-after-doctype-name doctype[0,13|10,11|-1,-1|-1,-1]! end=13
```

## parses: tree

```
Document[0,13]
  childNodes[0]: Doctype[0,13] name="a"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[12,13]:invalid-character-sequence-after-doctype-name warning[0,13]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE a x
```

## prints {"mode":"minify"}: code

```
<!doctype a x
```
