## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] enter:line-ending-blank[5,6] exit:line-ending-blank[5,6] enter:paragraph[6,21] enter:chunk-text[6,20] enter:data[6,20] exit:data[6,20] exit:chunk-text[6,20] exit:paragraph[6,21] end=21
```

## parses: tree

```
Root[0,21]
  children[0]: Paragraph[0,5]
    children: Text[0,4] value="body"
  children[1]: Definition[6,21] name="target" value="target" url[16,20]
```

## prints {"mode":"minify"}: code

```
body

[target]: /url
```

## prints {"mode":"beautify"}: code

```
body

[target]: /url
```
