## tokenizes: tokens

```
delim[0,1] ident[1,4] comma[4,5] whitespace[5,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,10] colon[10,11] ident[11,12] right-curly-bracket[12,13] end=13
```

## parses: tree

```
Stylesheet[0,13]
  rules: QualifiedRule[0,13] block[8,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="a\\"
    prelude[2]: Comma[4,5] value=","
    prelude[3]: Whitespace[5,6] value=" "
    prelude[4]: Delim[6,7] value="."
    prelude[5]: Ident[7,8] value="b"
    declarations: Declaration[9,12] name="c" name[9,10] value[11,12]
      value: Ident[11,12] value="d"
```

## prints {"mode":"beautify"}: code

```
.a\\,
.b {
  c: d;
}

```

## prints {"mode":"minify"}: code

```
.a\\,.b{c:d}
```

## prints {"mode":"copy"}: code

```
.a\\, .b{c:d}
```
