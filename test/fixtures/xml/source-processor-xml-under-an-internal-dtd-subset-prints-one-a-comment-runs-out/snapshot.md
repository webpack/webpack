## tokenizes: tokens

```
doctype[0,29|10,11|-1,-1|-1,-1|13,29] end=29
```

## parses: tree

```
Document[0,29]
  childNodes: Doctype[0,29] name="d"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!-- open ]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!-- open ]><d/>
```
