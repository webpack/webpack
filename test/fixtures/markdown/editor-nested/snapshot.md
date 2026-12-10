## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:data[0,6] exit:data[0,6] exit:chunk-text[0,6] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children: Text[0,6] value="nested"
```

## prints {"mode":"minify"}: code

```
nested
```

## prints {"mode":"beautify"}: code

```
nested
```
