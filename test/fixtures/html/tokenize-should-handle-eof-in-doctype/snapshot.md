## tokenizes: tokens

```
error[14,14]:eof-in-doctype doctype[0,14|10,14|-1,-1|-1,-1]! end=14
```

## parses: tree

```
Document[0,14]
  childNodes[0]: Doctype[0,14] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
error[14,14]:eof-in-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html
```

## prints {"mode":"minify"}: code

```
<!doctype html
```
