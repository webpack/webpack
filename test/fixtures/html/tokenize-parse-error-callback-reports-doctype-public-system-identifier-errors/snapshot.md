## tokenizes: tokens

```
warning[21,22]:missing-whitespace-after-doctype-public-keyword doctype[0,25|10,14|22,23|-1,-1] end=25
```

## parses: tree

```
Document[0,25]
  childNodes[0]: Doctype[0,25] name="html" publicId[22,23]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,22]:missing-whitespace-after-doctype-public-keyword warning[0,25]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC"x">
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC"x">
```
