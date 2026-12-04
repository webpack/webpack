## tokenizes: tokens

```
doctype[0,33|10,11|-1,-1|-1,-1|13,33] end=33
```

## parses: tree

```
Document[0,33]
  childNodes: Doctype[0,33] name="d"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ELEMENT d "x]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ELEMENT d "x]><d/>
```
