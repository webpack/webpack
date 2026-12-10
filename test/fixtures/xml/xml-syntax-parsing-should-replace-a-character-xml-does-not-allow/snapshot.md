## tokenizes: tokens

```
warning[0,0]:unexpected-null-character open[0,3|1,2] text[3,32] close[32,36|34,35] end=36
```

## parses: tree

```
Document[0,36]
  childNodes: Element[0,36] name="r" name[1,2] content[3,32] startTag[0,3] endTag[32,36]
    childNodes: Text[3,32] value="��😀�a�b"
```

## parses: errors

```
warning[0,0]:unexpected-null-character
```

## prints {"mode":"beautify"}: code

```
"<r>&#0;&#xD800;&#x1F600;&#12;a\u0000b</r>"
```

## prints {"mode":"minify"}: code

```
<r>��😀�a�b</r>
```
