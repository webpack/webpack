## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,19|13,18]number whitespace[19,20] percentage[20,24|20,23]number semicolon[24,25] whitespace[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[2,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,24] name="padding" name[4,11] value[13,24]
      value[0]: Percentage[13,19] value=6.123 value[13,18]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Percentage[20,24] value=3.1 value[20,23]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 6.123% 3.1%;
}

```

## prints {"mode":"minify"}: code

```
a{padding:6.123%3.1%}
```

## prints {"mode":"copy"}: code

```
a { padding: 6.123% 3.1%; }
```
