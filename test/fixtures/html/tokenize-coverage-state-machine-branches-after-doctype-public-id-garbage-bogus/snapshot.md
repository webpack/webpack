## tokenizes: tokens

```
warning[25,26]:missing-quote-before-doctype-system-identifier doctype[0,27|10,14|23,24|-1,-1]! end=27
```

## parses: tree

```
Document[0,27]
  childNodes[0]: Doctype[0,27] name="html" publicId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[25,26]:missing-quote-before-doctype-system-identifier warning[0,27]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "p"x>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "p"x>
```
