## tokenizes: tokens

```
comment[0,94|4,91|0,4]<!-- end=94
```

## parses: tree

```
Document[0,94]
  childNodes[0]: Comment[0,94] value="[if lt IE 9]><script src=\"h.js\"></script><link rel=\"stylesheet\"  href=\"a.css\"><![endif]"
  childNodes[1]: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
```

## parses: errors

```
warning[94,94]:expected-doctype-but-got-eof
```

## prints {"mode":"beautify"}: code

```
<!--[if lt IE 9]><script src="h.js"></script><link rel="stylesheet" href="a.css" /><![endif]-->
```

## prints {"mode":"minify"}: code

```
<!--[if lt IE 9]><script src="h.js"></script><link rel="stylesheet"  href="a.css"><![endif]-->
```

## prints {"mode":"copy"}: code

```
<!--[if lt IE 9]><script src="h.js"></script><link rel="stylesheet"  href="a.css"><![endif]-->
```
