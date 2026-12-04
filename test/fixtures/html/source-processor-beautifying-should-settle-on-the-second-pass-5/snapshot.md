## tokenizes: tokens

```
close[0,7|2,6] text[7,18] end=18
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,18] value=" leading ws"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[7,18]:expected-eof-but-got-char
```

## prints {"mode":"minify"}: code

```
<body> leading ws</body></html>
```

## prints {"mode":"beautify"}: code

```
<body> leading ws</body></html>
```
