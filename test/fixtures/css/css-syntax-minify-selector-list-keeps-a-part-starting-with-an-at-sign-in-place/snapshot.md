## tokenizes: tokens

```
ident[0,1] comma[1,2] at-keyword[2,8|3,8] whitespace[8,9] ident[9,15] left-curly-bracket[15,16] ident[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[15,29]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: AtKeyword[2,8] value="media" name[3,8]
    prelude[3]: Whitespace[8,9] value=" "
    prelude[4]: Ident[9,15] value="screen"
    rules: QualifiedRule[16,28] block[17,28]
      prelude: Ident[16,17] value="a"
      declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
        value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
b,
@media screen {
  a {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
b,@media screen{a{color:red}}
```

## prints {"mode":"copy"}: code

```
b,@media screen{a{color:red}}
```
