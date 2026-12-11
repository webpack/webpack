## tokenizes: tokens

```
enter:paragraph[0,8] enter:chunk-text[0,7] enter:data[0,7] exit:data[0,7] exit:chunk-text[0,7] exit:paragraph[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Paragraph[0,8]
    children[0]: Text[0,1] value="a"
    children[1]: Text[1,2] value="\n"
    children[2]: Text[6,7] value="b"
```

## prints {"mode":"beautify"}: code

```
a
b
```

## prints {"mode":"copy"}: code

```
a
    b

```
