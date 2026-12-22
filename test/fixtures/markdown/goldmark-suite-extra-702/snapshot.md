## tokenizes: tokens

```
enter:paragraph[0,9] enter:chunk-text[0,8] enter:character-escape[0,2] exit:character-escape[0,2] enter:data[2,6] exit:data[2,6] enter:character-escape[6,8] exit:character-escape[6,8] exit:chunk-text[0,8] exit:paragraph[0,9] end=9
```

## parses: tree

```
Root[0,9]
  children: Paragraph[0,9]
    children[0]: Text[0,2] value="\\"
    children[1]: Text[2,6] value="\\x00"
    children[2]: Text[6,8] value="\""
```

## prints {"mode":"beautify"}: code

```
\\\x00\"
```

## prints {"mode":"copy"}: code

```
\\\x00\"

```
