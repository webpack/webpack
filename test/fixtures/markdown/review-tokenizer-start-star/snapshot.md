## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children: Text[0,5] value="x*.a*"
```

## prints {"mode":"beautify"}: code

```
x*.a*
```
