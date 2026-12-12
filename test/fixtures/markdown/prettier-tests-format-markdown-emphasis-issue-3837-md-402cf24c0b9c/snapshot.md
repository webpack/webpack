## tokenizes: tokens

```
enter:paragraph[0,17] enter:chunk-text[0,16] enter:data[0,16] exit:data[0,16] exit:chunk-text[0,16] exit:paragraph[0,17] end=17
```

## parses: tree

```
Root[0,17]
  children: Paragraph[0,17]
    children[0]: Text[0,6] value="5 * 10"
    children[1]: Text[6,7] value="\n"
    children[2]: Text[7,16] value="a * b * c"
```

## prints {"mode":"beautify"}: code

```
5 * 10
a * b * c
```

## prints {"mode":"copy"}: code

```
5 * 10
a * b * c

```
