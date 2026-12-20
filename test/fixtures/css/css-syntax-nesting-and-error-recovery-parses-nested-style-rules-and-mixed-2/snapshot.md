## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[1,21]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,20] block[15,20]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Whitespace[13,14] value=" "
      prelude[2]: Ident[14,15] value="b"
      declarations: Declaration[16,19] name="y" name[16,17] value[18,19]
        value: Number[18,19] value=1 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  & b {
    y: 1;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;& b{y:1}}
```

## prints {"mode":"copy"}: code

```
a{color:red;& b{y:1}}
```
