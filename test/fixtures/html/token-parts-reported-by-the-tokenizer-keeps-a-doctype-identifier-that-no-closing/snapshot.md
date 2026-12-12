## tokenizes: tokens

```
error[24,24]:eof-in-doctype doctype[0,24|10,14|23,24|-1,-1]! end=24
```

## parses: tree

```
Document[0,24]
  childNodes[0]: Doctype[0,24] name="html" publicId[23,24]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[24,24]:eof-in-doctype warning[0,24]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "x
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "x
```
