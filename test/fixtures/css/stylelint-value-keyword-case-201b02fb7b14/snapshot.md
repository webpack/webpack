## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,21] colon[21,22] whitespace[22,23] ident[23,35] semicolon[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[2,38]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,35] name="counter-increment" name[4,21] value[23,35]
      value: Ident[23,35] value="COUNTER-NAME"
```

## prints {"mode":"beautify"}: code

```
a {
  counter-increment: COUNTER-NAME;
}

```

## prints {"mode":"minify"}: code

```
a{counter-increment:COUNTER-NAME}
```

## prints {"mode":"copy"}: code

```
a { counter-increment: COUNTER-NAME; }
```
