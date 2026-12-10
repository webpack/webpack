## tokenizes: tokens

```
enter:paragraph[0,6] enter:chunk-text[0,5] enter:data[0,2] exit:data[0,2] enter:character-escape[2,4] exit:character-escape[2,4] enter:data[4,5] exit:data[4,5] exit:chunk-text[0,5] exit:paragraph[0,6] end=6
```

## parses: tree

```
Root[0,6]
  children: Paragraph[0,6]
    children[0]: Text[0,2] value="x "
    children[1]: Text[2,4] value="`"
    children[2]: Text[4,5] value="`"
```

## prints {"mode":"minify"}: code

```
x \``
```

## prints {"mode":"beautify"}: code

```
x \``
```
