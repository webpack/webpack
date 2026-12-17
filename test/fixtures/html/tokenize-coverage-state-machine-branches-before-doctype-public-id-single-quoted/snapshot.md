## tokenizes: tokens

```
doctype[0,29|10,14|24,27|-1,-1] end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,29] name="html" publicId[24,27]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,29]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC 'abc'>
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC  'abc'>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC  'abc'>
```
