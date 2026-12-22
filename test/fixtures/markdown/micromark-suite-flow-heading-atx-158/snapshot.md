## tokenizes: tokens

```
enter:atx-heading[0,8] enter:atx-heading-sequence[0,1] exit:atx-heading-sequence[0,1] enter:atx-heading-text[2,8] enter:chunk-text[2,8] enter:data[2,6] exit:data[2,6] enter:character-escape[6,8] exit:character-escape[6,8] exit:chunk-text[2,8] exit:atx-heading-text[2,8] exit:atx-heading[0,8] end=8
```

## parses: tree

```
Root[0,8]
  children: Heading[0,8] value=1
    children[0]: Text[2,6] value="foo "
    children[1]: Text[6,8] value="#"
```

## prints {"mode":"beautify"}: code

```
# foo \#
```
