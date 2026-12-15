## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] whitespace[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,20] block[13,20]
    prelude: Ident[12,13] value="b"
    declarations: Declaration[14,19] name="top" name[14,17] value[18,19]
      value: Number[18,19] value=0 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
b {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red}b{top:0}
```

## prints {"mode":"copy"}: code

```
a{color:red}b{top:0}

```
