## tokenizes: tokens

```
enter:paragraph[0,13] enter:chunk-text[0,12] enter:data[0,12] exit:data[0,12] exit:chunk-text[0,12] exit:paragraph[0,13] end=13
```

## parses: tree

```
Root[0,13]
  children: Paragraph[0,13]
    children: Text[0,12] value="[link](a\\ b)"
```

## prints {"mode":"beautify"}: code

```
[link](a\ b)
```

## prints {"mode":"copy"}: code

```
[link](a\ b)

```
