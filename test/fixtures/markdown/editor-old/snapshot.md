## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,3] enter:data[0,3] exit:data[0,3] exit:chunk-text[0,3] exit:paragraph[0,4] end=4
```

## parses: tree

```
Root[0,4]
  children: Paragraph[0,4]
    children: Text[0,3] value="old"
```

## prints {"mode":"minify"}: code

```
old
```

## prints {"mode":"beautify"}: code

```
old
```
