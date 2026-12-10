## tokenizes: tokens

```
doctype[0,43|10,11|-1,-1|-1,-1|13,43] end=43
```

## parses: tree

```
Document[0,43]
  childNodes: Doctype[0,43] name="d"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE d [<!ENTITY e "unterminated]><d/>
```
