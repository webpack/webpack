## tokenizes: tokens

```
warning[0,0]:unexpected-null-character open[0,3|1,2] text[3,6] close[6,10|8,9] end=10
```

## parses: tree

```
Document[0,10]
  childNodes: Element[0,10] name="r" name[1,2] content[3,6] startTag[0,3] endTag[6,10]
    childNodes: Text[3,6] value="a�b"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<r>a\u0000b</r>"
```

## prints {"mode":"minify"}: code

```
<r>a�b</r>
```
