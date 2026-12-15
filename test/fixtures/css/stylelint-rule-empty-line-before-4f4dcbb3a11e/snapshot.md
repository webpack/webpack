## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,13] ident[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[9,17]
  rules: QualifiedRule[13,17] block[15,17]
    prelude[0]: Ident[13,14] value="a"
    prelude[1]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
/* foo */

a {
}

```

## prints {"mode":"copy"}: code

```
"/* foo */\r\n\r\na {}"
```
