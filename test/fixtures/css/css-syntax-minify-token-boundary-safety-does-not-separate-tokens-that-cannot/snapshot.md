## tokenizes: tokens

```
delim[0,1] ident[1,2] comment[2,6|4,4|2,4]/* delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] number[11,12]integer right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[8,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[6,7] value="."
    prelude[3]: Ident[7,8] value="b"
    declarations: Declaration[9,12] name="c" name[9,10] value[11,12]
      value: Number[11,12] value=1 integer value[11,12]
```

## prints {"mode":"beautify"}: code

```
.a/**/.b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a.b{c:1}
```

## prints {"mode":"copy"}: code

```
.a/**/.b{c:1}
```
