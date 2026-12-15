## tokenizes: tokens

```
delim[0,1] ident[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] number[7,8]integer right-curly-bracket[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: QualifiedRule[0,9] block[4,9]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Delim[2,3] value="."
    prelude[3]: Ident[3,4] value="b"
    declarations: Declaration[5,8] name="c" name[5,6] value[7,8]
      value: Number[7,8] value=1 integer value[7,8]
```

## prints {"mode":"beautify"}: code

```
.a.b {
  c: 1;
}

```

## prints {"mode":"minify"}: code

```
.a.b{c:1}
```

## prints {"mode":"copy"}: code

```
.a.b{c:1}
```
