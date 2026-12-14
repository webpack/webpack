## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children: Text[0,7] value="changed"
```

## prints {"mode":"beautify"}: code

```
changed
```
