## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] ident[14,18] semicolon[18,19] whitespace[19,20] ident[20,27] colon[27,28] whitespace[28,29] ident[29,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[5,44]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations[0]: Declaration[7,18] name="color" name[7,12] value[14,18]
      value: Ident[14,18] value="pink"
    declarations[1]: Declaration[20,41] name="display" name[20,27] value[29,41]
      value: Ident[29,41] value="-webkit-flex"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: pink;
  display: -webkit-flex;
}

```

## prints {"mode":"minify"}: code

```
.foo{color:pink;display:-webkit-flex}
```

## prints {"mode":"copy"}: code

```
.foo { color: pink; display: -webkit-flex; }
```
