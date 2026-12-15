## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] number[6,7]integer semicolon[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,7] name="--l" name[2,5] value[6,7]
      value: Number[6,7] value=1 integer value[6,7]
    declarations[1]: Declaration[8,13] name="--l" name[8,11] value[12,13]
      value: Number[12,13] value=2 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  --l: 1;
  --l: 2;
}

```

## prints {"mode":"minify"}: code

```
a{--l:2}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{--l:2}
```

## prints {"mode":"copy"}: code

```
a{--l:1;--l:2}
```
