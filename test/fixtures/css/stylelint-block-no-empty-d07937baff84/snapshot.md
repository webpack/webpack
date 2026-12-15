## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,42|6,40|4,6]/* whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* stylelint-disable block-no-empty */
}

```

## prints {"mode":"copy"}: code

```
a { /* stylelint-disable block-no-empty */ }
```
