## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] comma[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,8] colon[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[5,11]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Ident[4,5] value="b"
    declarations: Declaration[6,10] name="\f" name[6,8] value[9,10]
      value: Number[9,10] value=1 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
b,
a,
b {
  \c: 1;
}

```

## prints {"mode":"minify"}: code

```
a,b{\C:1}
```

## prints {"mode":"copy"}: code

```
b,a,b{\c:1}
```
