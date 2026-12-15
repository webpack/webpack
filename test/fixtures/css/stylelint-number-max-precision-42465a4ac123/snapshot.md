## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,19|13,18]number whitespace[19,20] percentage[20,27|20,26]number semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[2,30]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,27] name="padding" name[4,11] value[13,27]
      value[0]: Percentage[13,19] value=6.123 value[13,18]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Percentage[20,27] value=3.1234 value[20,26]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 6.123% 3.1234%;
}

```

## prints {"mode":"minify"}: code

```
a{padding:6.123%3.1234%}
```

## prints {"mode":"copy"}: code

```
a { padding: 6.123% 3.1234%; }
```
