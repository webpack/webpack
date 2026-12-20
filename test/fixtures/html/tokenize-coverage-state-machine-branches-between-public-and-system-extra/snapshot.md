## tokenizes: tokens

```
doctype[0,32|10,14|23,24|29,30] end=32
```

## parses: tree

```
Document[0,32]
  childNodes[0]: Doctype[0,32] name="html" publicId[23,24] systemId[29,30]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,32]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "p" "s">
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p"   "s">
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC "p"   "s">
```
