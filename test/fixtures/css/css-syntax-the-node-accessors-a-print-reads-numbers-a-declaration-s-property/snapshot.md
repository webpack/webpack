## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,15] colon[15,16] number[16,17]integer semicolon[17,18] ident[18,21] colon[21,22] number[22,23]integer semicolon[23,24] ident[24,41] colon[41,42] ident[42,46] semicolon[46,47] ident[47,56] colon[56,57] ident[57,61] right-curly-bracket[61,62] end=62
```

## parses: tree

```
Stylesheet[0,62]
  rules: QualifiedRule[0,62] block[1,62]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,17] name="--x" name[12,15] value[16,17]
      value: Number[16,17] value=1 integer value[16,17]
    declarations[2]: Declaration[18,23] name="foo" name[18,21] value[22,23]
      value: Number[22,23] value=1 integer value[22,23]
    declarations[3]: Declaration[24,46] name="-webkit-transform" name[24,41] value[42,46]
      value: Ident[42,46] value="none"
    declarations[4]: Declaration[47,61] name="transform" name[47,56] value[57,61]
      value: Ident[57,61] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  --x: 1;
  foo: 1;
  -webkit-transform: none;
  transform: none;
}

```

## prints {"mode":"minify"}: code

```
a{color:red;--x:1;foo:1;-webkit-transform:none;transform:none}
```

## prints {"mode":"copy"}: code

```
a{color:red;--x:1;foo:1;-webkit-transform:none;transform:none}
```
