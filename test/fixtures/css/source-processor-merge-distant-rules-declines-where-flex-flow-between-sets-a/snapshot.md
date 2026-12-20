## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] delim[22,23] ident[23,24] left-curly-bracket[24,25] ident[25,34] colon[34,35] ident[35,41] whitespace[41,42] ident[42,46] right-curly-bracket[46,47] delim[47,48] ident[48,49] left-curly-bracket[49,50] ident[50,64] colon[64,65] ident[65,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules[0]: QualifiedRule[0,22] block[2,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,21] name="flex-direction" name[3,17] value[18,21]
      value: Ident[18,21] value="row"
  rules[1]: QualifiedRule[22,47] block[24,47]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,24] value="b"
    declarations: Declaration[25,46] name="flex-flow" name[25,34] value[35,46]
      value[0]: Ident[35,41] value="column"
      value[1]: Whitespace[41,42] value=" "
      value[2]: Ident[42,46] value="wrap"
  rules[2]: QualifiedRule[47,69] block[49,69]
    prelude[0]: Delim[47,48] value="."
    prelude[1]: Ident[48,49] value="c"
    declarations: Declaration[50,68] name="flex-direction" name[50,64] value[65,68]
      value: Ident[65,68] value="row"
```

## prints {"mode":"beautify"}: code

```
.a {
  flex-direction: row;
}
.b {
  flex-flow: column wrap;
}
.c {
  flex-direction: row;
}

```

## prints {"mode":"minify"}: code

```
.a{flex-direction:row}.b{flex-flow:column wrap}.c{flex-direction:row}
```

## prints {"mode":"minify","mergeDistantRules":true}: code

```
.a{flex-direction:row}.b{flex-flow:column wrap}.c{flex-direction:row}
```

## prints {"mode":"copy"}: code

```
.a{flex-direction:row}.b{flex-flow:column wrap}.c{flex-direction:row}
```
