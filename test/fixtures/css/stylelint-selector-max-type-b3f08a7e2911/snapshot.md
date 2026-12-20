## tokenizes: tokens

```
ident[0,3] comma[3,4] whitespace[4,6] ident[6,9] whitespace[9,10] ident[10,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Comma[3,4] value=","
    prelude[2]: Whitespace[4,6] value=" \n"
    prelude[3]: Ident[6,9] value="bar"
    prelude[4]: Whitespace[9,10] value=" "
    prelude[5]: Ident[10,13] value="baz"
    prelude[6]: Whitespace[13,14] value=" "
    prelude[7]: Ident[14,17] value="foo"
    prelude[8]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
foo,
bar baz foo {
}

```

## prints {"mode":"copy"}: code

```
foo, 
bar baz foo {}
```
