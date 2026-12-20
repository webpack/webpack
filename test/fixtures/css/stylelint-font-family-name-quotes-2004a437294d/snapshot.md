## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,15] colon[15,16] whitespace[16,17] string[17,29|18,28] semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="font-family" name[4,15] value[17,29]
      value: String[17,29] value="snake_case" value[18,28]
```

## prints {"mode":"beautify"}: code

```
a {
  font-family: "snake_case";
}

```

## prints {"mode":"minify"}: code

```
a{font-family:snake_case}
```

## prints {"mode":"copy"}: code

```
a { font-family: 'snake_case'; }
```
