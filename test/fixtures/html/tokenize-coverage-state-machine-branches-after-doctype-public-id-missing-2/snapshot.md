## tokenizes: tokens

```
warning[25,26]:missing-whitespace-between-doctype-public-and-system-identifiers doctype[0,29|10,14|23,24|26,27] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,29] name="html" publicId[23,24] systemId[26,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[25,26]:missing-whitespace-between-doctype-public-and-system-identifiers warning[0,29]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "p"'s'>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p"'s'>
```
