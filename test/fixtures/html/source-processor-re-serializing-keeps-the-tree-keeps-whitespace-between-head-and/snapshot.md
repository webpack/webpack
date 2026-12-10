## tokenizes: tokens

```
close[0,7|2,6] text[7,8] end=8
```

## parses: tree

```
Document[0,0]
  childNodes: Element[0,0] name="html"
    childNodes[0]: Element[0,0] name="head"
    childNodes[1]: Text[7,8] value="\n"
    childNodes[2]: Element[0,0] name="body"
```

## parses: errors

```
warning[0,7]:expected-doctype-but-got-end-tag
```

## prints {"mode":"beautify"}: code

```
</head>

```

## prints {"mode":"minify"}: code

```
</head>
```
