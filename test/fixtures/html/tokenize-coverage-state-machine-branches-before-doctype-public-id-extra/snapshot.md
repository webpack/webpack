## tokenizes: tokens

```
doctype[0,30|10,14|25,28|-1,-1] end=30
```

## parses: tree

```
Document[0,30]
  childNodes[0]: Doctype[0,30] name="html" publicId[25,28]
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,30]:unknown-doctype
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html PUBLIC "abc">
```

## prints {"mode":"minify"}: code

```
<!doctype html PUBLIC   "abc">
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html PUBLIC   "abc">
```
