## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,6] ident[6,9] whitespace[9,10] ident[10,13] whitespace[13,14] ident[14,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,6] value=" \n"
    prelude[3]: Ident[6,9] value="bar"
    prelude[4]: Whitespace[9,10] value=" "
    prelude[5]: Ident[10,13] value="baz"
    prelude[6]: Whitespace[13,14] value=" "
    prelude[7]: Ident[14,18] value="quux"
    prelude[8]: Whitespace[18,19] value=" "
    prelude[9]: Ident[19,22] value="bat"
    prelude[10]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
foo,
bar baz quux bat {
}

```

## prints {"mode":"copy"}: code

```
foo, 
bar baz quux bat {}
```
