## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,21|13,20]number whitespace[21,22] percentage[22,29|22,28]number semicolon[29,30] whitespace[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[2,32]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,29] name="padding" name[4,11] value[13,29]
      value[0]: Percentage[13,21] value=6.12345 value[13,20]
      value[1]: Whitespace[21,22] value=" "
      value[2]: Percentage[22,29] value=3.1234 value[22,28]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 6.12345% 3.1234%;
}

```

## prints {"mode":"minify"}: code

```
a{padding:6.12345%3.1234%}
```

## prints {"mode":"copy"}: code

```
a { padding: 6.12345% 3.1234%; }
```
