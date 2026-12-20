## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] right-curly-bracket[11,12] ident[12,13] left-curly-bracket[13,14] ident[14,20] colon[20,21] number[21,22]integer right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules[0]: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
  rules[1]: QualifiedRule[12,23] block[13,23]
    prelude: Ident[12,13] value="a"
    declarations: Declaration[14,22] name="margin" name[14,20] value[21,22]
      value: Number[21,22] value=0 integer value[21,22]
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
}
a {
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;margin:0}
```

## prints {"mode":"copy"}: code

```
a{color:red}a{margin:0}
```
