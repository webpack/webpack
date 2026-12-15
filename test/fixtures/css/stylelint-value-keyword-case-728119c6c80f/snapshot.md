## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] ident[15,22] semicolon[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,22] name="animation" name[4,13] value[15,22]
      value: Ident[15,22] value="INHERIT"
```

## prints {"mode":"beautify"}: code

```
a {
  animation: inherit;
}

```

## prints {"mode":"minify"}: code

```
a{animation:INHERIT}
```

## prints {"mode":"copy"}: code

```
a { animation: INHERIT; }
```
