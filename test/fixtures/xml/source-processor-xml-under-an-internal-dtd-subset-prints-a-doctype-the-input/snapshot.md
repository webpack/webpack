## tokenizes: tokens

```
doctype[0,36|10,11|-1,-1|-1,-1|13,36] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Doctype[0,36] name="d"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "v"
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "v"
```
