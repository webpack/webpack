## tokenizes: tokens

```
enter:paragraph[0,7] enter:chunk-text[0,6] enter:character-escape[0,2] exit:character-escape[0,2] enter:data[2,5] exit:data[2,5] enter:data[5,6] exit:data[5,6] exit:chunk-text[0,6] exit:paragraph[0,7] end=7
```

## parses: tree

```
Root[0,7]
  children: Paragraph[0,7]
    children[0]: Text[0,2] value="`"
    children[1]: Text[2,5] value="foo"
    children[2]: Text[5,6] value="`"
```

## prints {"mode":"beautify"}: code

```
\`foo`
```

## prints {"mode":"copy"}: code

```
\`foo`

```
