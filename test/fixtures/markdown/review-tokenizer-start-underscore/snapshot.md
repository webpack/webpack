## tokenizes: tokens

```
enter:paragraph[0,4] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,4] end=4
```

## parses: tree

```
Root[0,4]
  children: Paragraph[0,4]
    children: Text[0,4] value="x_a_"
```

## prints {"mode":"beautify"}: code

```
x_a_
```
