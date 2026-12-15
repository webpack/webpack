## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] at-keyword[4,16|5,16] whitespace[16,17] url[17,23|21,22] semicolon[23,24] delim[24,25] ident[25,26] left-curly-bracket[26,27] ident[27,32] colon[32,33] ident[33,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="e"
  rules[1]: AtRule[4,23] name="namespace" name[5,16]
    prelude[0]: Whitespace[16,17] value=" "
    prelude[1]: Url[17,23] value="x" value[21,22]
  rules[2]: QualifiedRule[24,37] block[26,37]
    prelude[0]: Delim[24,25] value="."
    prelude[1]: Ident[25,26] value="a"
    declarations: Declaration[27,36] name="color" name[27,32] value[33,36]
      value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
.e {
}
@name\73pace url(x);
.a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.e{}@namespace url(x);.a{color:red}
```

## prints {"mode":"copy"}: code

```
.e{}@name\73pace url(x);.a{color:red}
```
