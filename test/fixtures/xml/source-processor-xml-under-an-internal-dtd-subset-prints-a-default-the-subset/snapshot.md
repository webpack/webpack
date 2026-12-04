## tokenizes: tokens

```
doctype[0,52|10,11|-1,-1|-1,-1|13,52] end=52
```

## parses: tree

```
Document[0,52]
  childNodes: Doctype[0,52] name="d"
```

## prints {"xml":true,"mode":"minify"}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "unterminated]><d/>
```

## prints {"xml":true,"mode":"beautify"}: code

```
<!DOCTYPE d [<!ATTLIST d a CDATA "unterminated]><d/>
```
