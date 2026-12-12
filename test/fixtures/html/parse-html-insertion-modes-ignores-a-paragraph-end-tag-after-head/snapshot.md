## tokenizes: tokens

```
doctype[0,15|10,14|-1,-1|-1,-1] open[15,21|16,20] close[21,28|23,27] close[28,32|30,31] comment[32,42|36,39|32,36]<!-- end=42
```

## parses: tree

```
Document[0,42]
  childNodes[0]: Doctype[0,15] name="html"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[15,21] name="head" name[16,20] content[21,21] startTag[15,21]
    childNodes[1]: Comment[32,42] value="foo"
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[28,32]:unexpected-end-tag
```

## prints {"mode":"beautify"}: code

```
<!doctype html><head></head><!--foo-->
```

## prints {"mode":"minify"}: code

```
<!doctype html><head></head>
```

## prints {"mode":"copy"}: code

```
<!doctype html><head></head></p><!--foo-->
```
