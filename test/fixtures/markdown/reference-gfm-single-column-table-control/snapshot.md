## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:data[0,8] exit:data[0,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children[0]: Text[0,2] value="h2"
    children[1]: Text[2,3] value="\n"
    children[2]: Text[3,8] value="|---|"
```

## prints {"mode":"beautify"}: code

```
h2
|---|
```

## prints {"mode":"copy"}: code

```
h2
|---|

```
