## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] whitespace[7,8] ident[8,11] whitespace[11,12] ident[12,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Whitespace[7,8] value=" "
    prelude[4]: Ident[8,11] value="baz"
    prelude[5]: Whitespace[11,12] value=" "
    prelude[6]: Ident[12,16] value="quux"
    prelude[7]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar baz quux {
}

```

## prints {"mode":"copy"}: code

```
foo bar baz quux {}
```
