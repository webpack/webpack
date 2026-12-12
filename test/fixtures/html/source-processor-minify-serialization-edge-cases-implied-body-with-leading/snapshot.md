## tokenizes: tokens

```
close[0,7|2,6] text[7,11] end=11
```

## parses: tree

```
Document[0,11]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[7,11] value=" foo"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag warning[7,11]:expected-eof-but-got-char
```

## prints {"mode":"beautify"}: code

```
<body> foo</body></html>
```

## prints {"mode":"copy"}: code

```
</html> foo
```
