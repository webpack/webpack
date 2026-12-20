## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,17] colon[17,18] number[18,19]integer right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--a" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,13] name="--b" name[8,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
    declarations[2]: Declaration[14,19] name="--a" name[14,17] value[18,19]
      value: Number[18,19] value=3 integer value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  --a: 1;
  --b: 2;
  --a: 3;
}

```

## prints {"mode":"minify"}: code

```
a{--b:2;--a:3}
```

## prints {"mode":"copy"}: code

```
a{--a:1;--b:2;--a:3}
```
