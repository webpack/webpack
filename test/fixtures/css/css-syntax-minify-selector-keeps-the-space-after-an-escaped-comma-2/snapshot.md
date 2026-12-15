## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,7] left-curly-bracket[7,8] ident[8,9] colon[9,10] ident[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[7,12]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="a>"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,7] value="b"
    declarations: Declaration[8,11] name="c" name[8,9] value[10,11]
      value: Ident[10,11] value="d"
```

## prints {"mode":"beautify"}: code

```
.a\> .b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
.a\> .b{c:d}
```

## prints {"mode":"copy"}: code

```
.a\> .b{c:d}
```
