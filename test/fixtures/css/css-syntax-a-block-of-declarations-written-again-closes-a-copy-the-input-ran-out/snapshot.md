## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[14,26] block[16,26]
    prelude[0]: Delim[14,15] value="."
    prelude[1]: Ident[15,16] value="b"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.b {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a,.b{color:red}
```

## prints {"mode":"copy"}: code

```
.a{color:red}
.b{color:red
```
