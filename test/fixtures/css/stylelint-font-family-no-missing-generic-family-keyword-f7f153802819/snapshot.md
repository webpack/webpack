## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] ident[17,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="font-family" name[4,15] value[17,24]
      value: Ident[17,24] value="initial"
```

## prints {"mode":"beautify"}: code

```
b {
  font-family: initial;
}

```

## prints {"mode":"minify"}: code

```
b{font-family:initial}
```

## prints {"mode":"copy"}: code

```
b { font-family: initial; }
```
