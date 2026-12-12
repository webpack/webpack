## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] open[21,29|22,27|27,28]/ end=29
```

## parses: tree

```
Document[0,29]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[15,29] name="body" name[16,20] content[21,29] startTag[15,21]
```

## parses: errors

```
warning[21,29]:unexpected-start-tag-ignored warning[21,29]:non-void-html-element-start-tag-with-trailing-solidus
```

## prints {"mode":"beautify"}: code

```
<!DOCTYPE html><body></body>
```

## prints {"mode":"minify"}: code

```
<!doctype html><body></body>
```

## prints {"mode":"copy"}: code

```
<!DOCTYPE html><body><frame/>
```
