## tokenizes: tokens

```
doctype[0,26|10,11|-1,-1|-1,-1|13,26] end=26
```

## parses: tree

```
Document[0,26]
  childNodes: Doctype[0,26] name="d"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<?open ]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<?open ]><d/>
```
