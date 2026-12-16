## tokenizes: tokens

```
doctype[0,44|10,14|-1,-1|23,42] text[44,45] end=45
```

## parses: tree

```
Document[0,45]
  childNodes[0]: Doctype[0,44] name="html" systemId[23,42]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM "about:legacy-compat">

```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM "about:legacy-compat">
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html SYSTEM "about:legacy-compat">

```
