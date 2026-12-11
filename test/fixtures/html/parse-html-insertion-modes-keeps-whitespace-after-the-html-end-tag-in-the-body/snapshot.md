## tokenizes: tokens

```
close[0,7|2,6] text[7,8] open[8,14|9,13] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,8] value=" "
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[8,14]:expected-eof-but-got-start-tag warning[8,14]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<body> </body></html>
```

## prints {"mode":"copy"}: code

```
</html> <head>
```
