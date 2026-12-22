## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:character-escape[0,2] exit:character-escape[0,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:data[4,6] exit:data[4,6] exit:chunk-text[0,6] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children[0]: Text[0,2] value="\\"
    children[1]: Text[2,4] value="\\"
    children[2]: Text[4,5] value="\n"
    children[3]: Text[5,6] value="a"
```

## prints {"mode":"beautify"}: code

```
\\\\
a
```

## prints {"mode":"copy"}: code

```
\\\\
a

```
