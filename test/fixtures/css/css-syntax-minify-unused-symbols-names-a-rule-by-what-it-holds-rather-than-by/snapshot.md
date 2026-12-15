## tokenizes: tokens

```
delim[0,1] ident[1,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] delim[16,17] ident[17,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,33] right-curly-bracket[33,34] delim[34,35] ident[35,40] left-curly-bracket[40,41] ident[41,46] colon[46,47] ident[47,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules[0]: QualifiedRule[0,16] block[5,16]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="gone"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
  rules[1]: QualifiedRule[16,34] block[21,34]
    prelude[0]: Delim[16,17] value="."
    prelude[1]: Ident[17,21] value="kept"
    declarations: Declaration[22,33] name="color" name[22,27] value[28,33]
      value: Ident[28,33] value="green"
  rules[2]: QualifiedRule[34,52] block[40,52]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,40] value="other"
    declarations: Declaration[41,51] name="color" name[41,46] value[47,51]
      value: Ident[47,51] value="blue"
```

## prints {"mode":"beautify"}: code

```
.gone {
  color: red;
}
.kept {
  color: green;
}
.other {
  color: blue;
}

```

## prints {"mode":"minify"}: code

```
.gone{color:red}.kept{color:green}.other{color:blue}
```

## prints {"mode":"minify","unusedSymbols":["gone"]}: code

```
.kept{color:green}.other{color:blue}
```

## prints {"mode":"copy"}: code

```
.gone{color:red}.kept{color:green}.other{color:blue}
```
