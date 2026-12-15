## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,3] comma[3,4] ident[4,5] left-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[5,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="+"
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Ident[4,5] value="c"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a + b,
c {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a+b,c{color:red}
```

## prints {"mode":"copy"}: code

```
a+b,c{color:red}
```
