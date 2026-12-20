## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] comment[3,13|5,11|3,5]/* ident[13,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[15,17]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[13,14] value="a"
    prelude[4]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
a, /* test */
a {
}

```

## prints {"mode":"copy"}: code

```
a, /* test */a {}
```
