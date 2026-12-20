## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] at-keyword[2,8|3,8] whitespace[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,12] colon[12,13] number[13,14]integer right-curly-bracket[14,15] at-keyword[15,21|16,21] whitespace[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] number[26,27]integer right-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    rules[0]: AtRule[2,15] name="media" name[3,8] block[10,15]
      prelude[0]: Whitespace[8,9] value=" "
      prelude[1]: Ident[9,10] value="x"
      declarations: Declaration[11,14] name="c" name[11,12] value[13,14]
        value: Number[13,14] value=1 integer value[13,14]
    rules[1]: AtRule[15,28] name="media" name[16,21] block[23,28]
      prelude[0]: Whitespace[21,22] value=" "
      prelude[1]: Ident[22,23] value="x"
      declarations: Declaration[24,27] name="d" name[24,25] value[26,27]
        value: Number[26,27] value=2 integer value[26,27]
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  @media x {
    c: 1;
  }
  @media x {
    d: 2;
  }
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{@media x{c:1;d:2}color:red}
```

## prints {"mode":"copy"}: code

```
a{@media x{c:1}@media x{d:2}color:red}
```
