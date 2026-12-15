## tokenizes: tokens

```
comment[0,17|2,15|0,2]/* whitespace[17,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[17,23]
  rules: QualifiedRule[19,23] block[21,23]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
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
