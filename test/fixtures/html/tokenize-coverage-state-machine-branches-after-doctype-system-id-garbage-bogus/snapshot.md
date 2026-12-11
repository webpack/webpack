## tokenizes: tokens

```
warning[26,27]:unexpected-character-after-doctype-system-identifier doctype[0,34|10,14|-1,-1|23,24] end=34
```

## parses: tree

```
Document[0,34]
  childNodes[0]: Doctype[0,34] name="html" systemId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[26,27]:unexpected-character-after-doctype-system-identifier warning[0,34]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html SYSTEM "s" garbage>
```

## prints {"mode":"minify"}: code

```
<!doctype html SYSTEM "s" garbage>
```
