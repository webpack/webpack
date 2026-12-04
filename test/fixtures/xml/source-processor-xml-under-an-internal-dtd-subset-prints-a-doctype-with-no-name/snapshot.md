## tokenizes: tokens

```
doctype[0,10|-1,-1|-1,-1|-1,-1|-1,-1] open[10,14|11,12|12,13]/ end=14
```

## parses: tree

```
Document[0,14]
  childNodes[0]: Doctype[0,10]
  childNodes[1]: Element[10,14] name="d" selfClosing name[11,12] content[14,14] startTag[10,14]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE><d/>
```
