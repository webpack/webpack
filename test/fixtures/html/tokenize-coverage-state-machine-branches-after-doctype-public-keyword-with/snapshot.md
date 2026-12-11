## tokenizes: tokens

```
doctype[0,50|10,14|23,48|-1,-1] end=50
```

## parses: tree

```
Document[0,50]
  childNodes[0]: Doctype[0,50] name="html" publicId[23,48]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,50]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "-//W3C//DTD HTML 4.01//EN">
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC "-//W3C//DTD HTML 4.01//EN">
```
