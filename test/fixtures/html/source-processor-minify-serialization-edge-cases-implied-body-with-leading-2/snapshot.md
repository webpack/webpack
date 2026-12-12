## tokenizes: tokens

```
open[0,10|1,9] text[10,14] end=14
```

## parses: tree

```
Document[0,14]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Element[0,0] name="body"
      childNodes: Text[10,14] value=" foo"
```

## parses: errors

```
warning[0,10]:expected-doctype-but-got-start-tag warning[0,10]:unexpected-start-tag-ignored
```

## prints {"mode":"beautify"}: code

```
<body> foo</body>
```

## prints {"mode":"copy"}: code

```
<colgroup> foo
```
