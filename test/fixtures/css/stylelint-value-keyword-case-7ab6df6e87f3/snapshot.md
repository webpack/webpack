## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,34] semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="animation-name" name[4,18] value[20,34]
      value: Ident[20,34] value="ANIMATION-NAME"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: ANIMATION-NAME;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:ANIMATION-NAME}
```

## prints {"mode":"copy"}: code

```
a { animation-name: ANIMATION-NAME; }
```
