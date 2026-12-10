## tokenizes: tokens

```
open[0,3|1,2] text[3,18] close[18,22|20,21] end=22
```

## parses: tree

```
Document[0,22]
  childNodes: Element[0,22] name="r" name[1,2] content[3,18] startTag[0,3] endTag[18,22]
    childNodes: Text[3,18] value="&foo?;&a(b;&.c;"
```

## prints {"mode":"beautify"}: code

```
<r>&foo?;&a(b;&.c;</r>
```

## prints {"mode":"minify"}: code

```
<r>&amp;foo?;&amp;a(b;&amp;.c;</r>
```
