## tokenizes: tokens

```
doctype[0,23|10,11|-1,-1|20,21|-1,-1] end=23
```

## parses: tree

```
Document[0,23]
  childNodes: Doctype[0,23] name="r" systemId[20,21]
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE r SYSTEM 's'>
```
