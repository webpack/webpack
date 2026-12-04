## tokenizes: tokens

```
close[0,7|2,6] text[7,34] end=34
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,34] value=" leading whitespace in body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[7,34]:expected-eof-but-got-char
```

## prints {"mode":"minify"}: code

```
<body> leading whitespace in body</body></html>
```

## prints {"print":"htmlMinify"}: code

```
<body> leading whitespace in body</body></html>
```
