## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,14] colon[14,15] whitespace[15,16] ident[16,28] semicolon[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[5,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,28] name="dIsPlAy" name[7,14] value[16,28]
      value: Ident[16,28] value="-webkit-flex"
```

## prints {"mode":"beautify"}: code

```
.foo {
  display: -webkit-flex;
}

```

## prints {"mode":"minify"}: code

```
.foo{display:-webkit-flex}
```

## prints {"mode":"copy"}: code

```
.foo { dIsPlAy: -webkit-flex; }
```
