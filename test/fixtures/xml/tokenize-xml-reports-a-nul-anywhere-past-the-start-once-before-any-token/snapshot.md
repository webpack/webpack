## tokenizes: tokens

```
warning[0,0]:unexpected-null-character open[0,3|1,2] text[3,4] close[4,8|6,7] end=8
```

## parses: tree

```
Document[0,8]
  childNodes: Element[0,8] name="a" name[1,2] content[3,4] startTag[0,3] endTag[4,8]
    childNodes: Text[3,4] value="�"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<a>\u0000</a>"
```

## prints {"mode":"minify"}: code

```
<a>�</a>
```
