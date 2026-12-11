## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,24|16,23] open[24,29|25,28] open[29,36|30,35] open[36,42|37,41] open[42,49|43,48] end=49
```

## parses: tree

```
Document[0,49]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[15,24]:unexpected-start-tag-ignored warning[24,29]:unexpected-start-tag-ignored warning[29,36]:unexpected-start-tag-ignored warning[36,42]:unexpected-start-tag-ignored warning[42,49]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html>
```

## prints {"mode":"minify"}: code

```
<!doctype html>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><caption><col><frame><head><tbody>
```
