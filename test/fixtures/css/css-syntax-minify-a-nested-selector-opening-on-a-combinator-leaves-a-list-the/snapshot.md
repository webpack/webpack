## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] comma[3,4] ident[4,5] comma[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,11] colon[11,12] number[12,13]integer right-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    rules: QualifiedRule[2,14] block[7,14]
      prelude[0]: Ident[2,3] value="b"
      prelude[1]: Comma[3,4] value=","
      prelude[2]: Ident[4,5] value="c"
      prelude[3]: Comma[5,6] value=","
      prelude[4]: Ident[6,7] value="d"
      declarations: Declaration[8,13] name="top" name[8,11] value[12,13]
        value: Number[12,13] value=0 integer value[12,13]
```

## prints {"mode":"beautify"}: code

```
a {
  b,
  c,
  d {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
a{b,c,d{top:0}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a b,a c,a d{top:0}
```

## prints {"mode":"copy"}: code

```
a{b,c,d{top:0}}
```
