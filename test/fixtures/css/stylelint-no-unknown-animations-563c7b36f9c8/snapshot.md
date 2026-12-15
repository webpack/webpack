## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,24] semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="animation-name" name[4,18] value[20,24]
      value: Ident[20,24] value="NONE"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: none;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:NONE}
```

## prints {"mode":"copy"}: code

```
a { animation-name: NONE; }
```
