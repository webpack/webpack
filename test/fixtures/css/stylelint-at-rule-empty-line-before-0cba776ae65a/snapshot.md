## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,13] at-keyword[13,19|14,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[9,22]
  rules: AtRule[13,22] name="media" name[14,19] block[20,22]
    prelude: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
/* foo */

@media {
}

```

## prints {"mode":"copy"}: code

```
"/* foo */\r\n\r\n@media {}"
```
