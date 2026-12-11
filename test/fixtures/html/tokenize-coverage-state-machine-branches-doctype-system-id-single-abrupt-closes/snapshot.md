## tokenizes: tokens

```
warning[26,27]:abrupt-doctype-system-identifier doctype[0,27|10,14|-1,-1|23,26]! end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,27] name="html" systemId[23,26]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[26,27]:abrupt-doctype-system-identifier warning[0,27]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM 'abc>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM 'abc>
```
