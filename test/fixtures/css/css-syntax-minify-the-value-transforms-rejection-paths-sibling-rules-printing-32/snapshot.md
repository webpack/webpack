## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] number[6,7]integer right-curly-bracket[7,8] right-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,14] colon[14,15] number[15,16]integer right-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules[0]: QualifiedRule[0,9] block[1,9]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,8] block[3,8]
      prelude: Ident[2,3] value="i"
      declarations: Declaration[4,7] name="y" name[4,5] value[6,7]
        value: Number[6,7] value=2 integer value[6,7]
  rules[1]: QualifiedRule[9,18] block[10,18]
    prelude: Ident[9,10] value="b"
    rules: QualifiedRule[11,17] block[12,17]
      prelude: Ident[11,12] value="i"
      declarations: Declaration[13,16] name="y" name[13,14] value[15,16]
        value: Number[15,16] value=2 integer value[15,16]
```

## prints {"mode":"beautify"}: code

```
a {
  i {
    y: 2;
  }
}
b {
  i {
    y: 2;
  }
}

```

## prints {"mode":"minify"}: code

```
a{i{y:2}}b{i{y:2}}
```

## prints {"mode":"copy"}: code

```
a{i{y:2}}b{i{y:2}}
```
