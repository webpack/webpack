## tokenizes: tokens

```
warning[16,17]:invalid-character-sequence-after-doctype-name doctype[0,30|10,15|-1,-1|-1,-1]! end=30
```

## parses: tree

```
Document[0,30]
  childNodes[0]: Doctype[0,30] name="<meta"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[16,17]:invalid-character-sequence-after-doctype-name warning[0,30]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!doctype <meta charset=utf-8>
```

## parses {"entry":"declaresUtf8"}: answer

```
false
```
