## tokenizes: tokens

```
doctype[0,12|10,11|-1,-1|-1,-1|-1,-1] open[12,16|13,14|14,15]/ end=16
```

## parses: tree

```
Document[0,16]
  childNodes[0]: Doctype[0,12] name="d"
  childNodes[1]: Element[12,16] name="d" selfClosing name[13,14] content[16,16] startTag[12,16]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d><d/>
```

## prints {"xml":true,"mode":"minify","skip":{"doctype":true}}: code

```
<d/>
```
