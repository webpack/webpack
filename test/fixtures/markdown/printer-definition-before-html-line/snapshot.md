## tokenizes: tokens

```
enter:paragraph[0,16] enter:chunk-text[0,15] enter:data[0,10] exit:data[0,10] enter:html-text[10,15] exit:html-text[10,15] exit:chunk-text[0,15] exit:paragraph[0,16] end=16
```

## parses: tree

```
Root[0,16]
  children[0]: Definition[0,6] name="a" value="a" url[4,5]
  children[1]: Paragraph[6,16]
    children: Html[10,15] value="<div>"
```

## prints {"mode":"beautify"}: code

```
[a]: a
    <div>

```

## prints {"mode":"copy"}: code

```
[a]:a
    <div>

```
