## tokenizes: tokens

```
ident[0,1] whitespace[1,3] ident[3,4] whitespace[4,5] comma[5,6] whitespace[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] semicolon[18,19] ident[19,20] colon[20,21] warning[21,22]:invalid-escape delim[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[8,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,3] value="  "
    prelude[2]: Ident[3,4] value="b"
    prelude[3]: Whitespace[4,5] value=" "
    prelude[4]: Comma[5,6] value=","
    prelude[5]: Whitespace[6,7] value=" "
    prelude[6]: Ident[7,8] value="c"
    declarations[0]: Declaration[9,18] name="color" name[9,14] value[15,18]
      value: Ident[15,18] value="red"
    declarations[1]: Declaration[19,23] name="x" name[19,20] value[21,22]
      value: Delim[21,22] value="�"
```

## parses: errors

```
warning[21,22]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
a b , c {
  color: red;
  x: \
;
}
```

## prints {"mode":"minify"}: code

```
a b,c{color:red;x:\
}
```

## prints {"mode":"copy"}: code

```
a  b , c{color:red;x:\
}
```
