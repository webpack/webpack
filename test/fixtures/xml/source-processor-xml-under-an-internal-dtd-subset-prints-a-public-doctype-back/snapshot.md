## tokenizes: tokens

```
doctype[0,27|10,11|20,21|24,25|-1,-1] open[27,31|28,29|29,30]/ end=31
```

## parses: tree

```
Document[0,31]
  childNodes[0]: Doctype[0,27] name="d" publicId[20,21] systemId[24,25]
  childNodes[1]: Element[27,31] name="d" selfClosing name[28,29] content[31,31] startTag[27,31]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d PUBLIC "p" "s"><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d PUBLIC "p" "s"><d/>
```
