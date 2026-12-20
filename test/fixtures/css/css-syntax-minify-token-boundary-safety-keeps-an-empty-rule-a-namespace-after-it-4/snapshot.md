## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] at-keyword[16,22|17,22] whitespace[22,23] ident[23,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,16] block[14,16]
    prelude[0]: Delim[12,13] value="."
    prelude[1]: Ident[13,14] value="b"
  rules[2]: AtRule[16,28] name="media" name[17,22] block[26,28]
    prelude[0]: Whitespace[22,23] value=" "
    prelude[1]: Ident[23,26] value="all"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
.b {
}
@media all {
}

```

## prints {"mode":"minify"}: code

```
a{color:red}
```

## prints {"mode":"copy"}: code

```
a{color:red}.b{}@media all{}
```
