## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,19] semicolon[19,20] whitespace[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[2,22]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,19] name="animation" name[4,13] value[15,19]
      value: Ident[15,19] value="NONE"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: none;
}

```

## prints {"mode":"minify"}: code

```
a{animation:NONE}
```

## prints {"mode":"copy"}: code

```
a { animation: NONE; }
```
