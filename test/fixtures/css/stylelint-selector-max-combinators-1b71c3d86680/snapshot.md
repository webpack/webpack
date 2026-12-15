## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,7] comma[7,8] whitespace[8,10] ident[10,13] whitespace[13,14] ident[14,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,7] value="bar"
    prelude[3]: Comma[7,8] value=","
    prelude[4]: Whitespace[8,10] value=" \n"
    prelude[5]: Ident[10,13] value="baz"
    prelude[6]: Whitespace[13,14] value=" "
    prelude[7]: Ident[14,18] value="quux"
    prelude[8]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
foo bar,
baz quux {
}

```

## prints {"mode":"copy"}: code

```
foo bar, 
baz quux {}
```
