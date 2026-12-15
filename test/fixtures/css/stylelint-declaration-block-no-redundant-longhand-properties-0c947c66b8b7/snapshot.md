## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,24] colon[24,25] whitespace[25,26] ident[26,35] semicolon[35,36] whitespace[36,37] ident[37,58] colon[58,59] whitespace[59,60] ident[60,65] semicolon[65,66] whitespace[66,67] ident[67,88] colon[88,89] whitespace[89,90] ident[90,96] semicolon[96,97] whitespace[97,98] right-curly-bracket[98,99] end=99
```

## parses: tree

```
Stylesheet[0,99]
  rules: QualifiedRule[0,99] block[2,99]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,35] name="text-decoration-line" name[4,24] value[26,35]
      value: Ident[26,35] value="underline"
    declarations[1]: Declaration[37,65] name="text-decoration-style" name[37,58] value[60,65]
      value: Ident[60,65] value="solid"
    declarations[2]: Declaration[67,96] name="text-decoration-color" name[67,88] value[90,96]
      value: Ident[90,96] value="purple"
```

## prints {"mode":"beautify"}: code

```
a {
  text-decoration-line: underline;
  text-decoration-style: solid;
  text-decoration-color: purple;
}

```

## prints {"mode":"minify"}: code

```
a{text-decoration-line:underline;text-decoration-style:solid;text-decoration-color:purple}
```

## prints {"mode":"copy"}: code

```
a { text-decoration-line: underline; text-decoration-style: solid; text-decoration-color: purple; }
```
