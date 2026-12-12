## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] doctype[21,36|31,35|-1,-1|-1,-1] open[36,42|37,41] close[42,46|44,45] end=46
```

## parses: tree

```
Document[0,46]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,46] name="head" name[16,20] content[21,46] startTag[15,21]
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[21,36]:unexpected-doctype warning[36,42]:two-heads-are-not-better-than-one warning[42,46]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><head></head>
```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><head><!DOCTYPE html><head></x>
```
