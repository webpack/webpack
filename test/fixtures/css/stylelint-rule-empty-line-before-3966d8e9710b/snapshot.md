## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[9,15]
  rules: QualifiedRule[11,15] block[13,15]
    prelude[0]: Ident[11,12] value="a"
    prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
/* foo */
a {
}

```

## prints {"mode":"copy"}: code

```
"/* foo */\r\na {}"
```
