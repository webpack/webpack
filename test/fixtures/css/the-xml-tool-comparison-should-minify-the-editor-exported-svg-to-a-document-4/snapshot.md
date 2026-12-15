## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] delim[5,6] ident[6,9] right-curly-bracket[9,10] delim[10,11] ident[11,14] left-curly-bracket[14,15] ident[15,26] colon[26,27] ident[27,36] semicolon[36,37] ident[37,46] colon[46,47] dimension[47,51|47,49|49,51]integer right-curly-bracket[51,52] ident[52,56] delim[56,57] ident[57,62] left-curly-bracket[62,63] ident[63,67] colon[67,68] hash[68,72|69,72] right-curly-bracket[72,73] end=73
```

## parses: tree

```
Stylesheet[0,73]
  rules[0]: QualifiedRule[0,10] block[4,10]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="st0"
  rules[1]: QualifiedRule[10,52] block[14,52]
    prelude[0]: Delim[10,11] value="."
    prelude[1]: Ident[11,14] value="st1"
    declarations[0]: Declaration[15,36] name="font-family" name[15,26] value[27,36]
      value: Ident[27,36] value="Helvetica"
    declarations[1]: Declaration[37,51] name="font-size" name[37,46] value[47,51]
      value: Dimension[47,51] name="px" value=12 integer name[49,51] value[47,49]
  rules[2]: QualifiedRule[52,73] block[62,73]
    prelude[0]: Ident[52,56] value="text"
    prelude[1]: Delim[56,57] value=">"
    prelude[2]: Ident[57,62] value="tspan"
    declarations: Declaration[63,72] name="fill" name[63,67] value[68,72]
      value: Hash[68,72] value="333" name[69,72]
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
.st0 {
  &st0;
}
.st1 {
  font-family: Helvetica;
  font-size: 12px;
}
text > tspan {
  fill: #333;
}

```

## prints {"mode":"minify"}: code

```
.st0{&st0}.st1{font-family:Helvetica;font-size:12px}text>tspan{fill:#333}
```

## prints {"mode":"copy"}: code

```
.st0{&st0}.st1{font-family:Helvetica;font-size:12px}text>tspan{fill:#333}
```
