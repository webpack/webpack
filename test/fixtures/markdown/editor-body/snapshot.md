## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children: Text[0,4] value="body"
```

## prints {"mode":"minify"}: code

```
body
```

## prints {"mode":"beautify"}: code

```
body
```
