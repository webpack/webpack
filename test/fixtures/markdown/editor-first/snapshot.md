## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,5] exit:data[0,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children: Text[0,5] value="first"
```

## prints {"mode":"minify"}: code

```
first
```

## prints {"mode":"beautify"}: code

```
first
```
