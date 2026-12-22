## tokenizes: tokens

```
enter:atx-heading[0,12] enter:atx-heading-sequence[0,3] exit:atx-heading-sequence[0,3] enter:atx-heading-text[4,12] enter:chunk-text[4,12] enter:data[4,8] exit:data[4,8] enter:character-escape[8,10] exit:character-escape[8,10] enter:data[10,12] exit:data[10,12] exit:chunk-text[4,12] exit:atx-heading-text[4,12] exit:atx-heading[0,12] end=12
```

## parses: tree

```
Root[0,12]
  children: Heading[0,12] value=3
    children[0]: Text[4,8] value="foo "
    children[1]: Text[8,10] value="#"
    children[2]: Text[10,12] value="##"
```

## prints {"mode":"beautify"}: code

```
### foo \###
```
