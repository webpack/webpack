## tokenizes: tokens

```
ident[0,5] comment[5,14|7,12|5,7]/* colon[14,15] ident[15,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Ident[0,5] value="label"
    prelude[1]: Colon[14,15] value=":"
    prelude[2]: Ident[15,22] value="enabled"
    prelude[3]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
label/* foo */:enabled {
}

```

## prints {"mode":"copy"}: code

```
label/* foo */:enabled {}
```
