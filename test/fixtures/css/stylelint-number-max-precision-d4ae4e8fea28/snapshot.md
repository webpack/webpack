## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] percentage[13,17|13,16]number whitespace[17,18] percentage[18,23|18,22]number semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="padding" name[4,11] value[13,23]
      value[0]: Percentage[13,17] value=6.1 value[13,16]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Percentage[18,23] value=3.12 value[18,22]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 6.1% 3.12%;
}

```

## prints {"mode":"minify"}: code

```
a{padding:6.1%3.12%}
```

## prints {"mode":"copy"}: code

```
a { padding: 6.1% 3.12%; }
```
