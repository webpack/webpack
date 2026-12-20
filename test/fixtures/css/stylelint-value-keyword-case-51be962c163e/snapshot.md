## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="counter-reset" name[4,17] value[19,31]
      value: Ident[19,31] value="COUNTER-NAME"
```

## prints {"mode":"beautify"}: code

```
a {
  counter-reset: COUNTER-NAME;
}

```

## prints {"mode":"minify"}: code

```
a{counter-reset:COUNTER-NAME}
```

## prints {"mode":"copy"}: code

```
a { counter-reset: COUNTER-NAME; }
```
