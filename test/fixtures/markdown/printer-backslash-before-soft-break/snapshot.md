## tokenizes: tokens

```
enter:paragraph[0,5] enter:chunk-text[0,4] enter:data[0,4] exit:data[0,4] exit:chunk-text[0,4] exit:paragraph[0,5] end=5
```

## parses: tree

```
Root[0,5]
  children: Paragraph[0,5]
    children[0]: Text[0,1] value="\\"
    children[1]: Text[2,3] value="\n"
    children[2]: Text[3,4] value="a"
```

## prints {"mode":"beautify"}: code

```
\\
a
```

## prints {"mode":"copy"}: code

```
\ 
a

```
