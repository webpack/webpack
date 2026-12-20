## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* whitespace[13,15] ident[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[13,19]
  rules: QualifiedRule[15,19] block[17,19]
    prelude[0]: Ident[15,16] value="a"
    prelude[1]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
/* comment */

a {
}

```

## prints {"mode":"copy"}: code

```
/* comment */

a {}
```
