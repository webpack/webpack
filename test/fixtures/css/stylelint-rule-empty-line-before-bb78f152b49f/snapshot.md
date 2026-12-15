## tokenizes: tokens

```
comment[0,17|2,15|0,2]/* whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[17,22]
  rules: QualifiedRule[18,22] block[20,22]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
/**
 * comment
*/
a {
}

```

## prints {"mode":"copy"}: code

```
/**
 * comment
*/
a {}
```
