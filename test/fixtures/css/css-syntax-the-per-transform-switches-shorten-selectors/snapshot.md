## tokenizes: tokens

```
ident[0,1] comma[1,2] ident[2,3] comma[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,7] colon[7,8] number[8,9]integer right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[5,10]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Ident[4,5] value="b"
    declarations: Declaration[6,9] name="c" name[6,7] value[8,9]
      value: Number[8,9] value=1 integer value[8,9]
```

## prints {"mode":"beautify"}: code

```
b,
a,
b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
a,b{c:1}
```

## prints {"mode":"minify","transforms":{"shortenSelectors":false}}: code

```
b,a,b{c:1}
```

## prints {"mode":"copy"}: code

```
b,a,b{c:1}
```
