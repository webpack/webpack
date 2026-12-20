## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,14] colon[14,15] whitespace[15,16] ident[16,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[5,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,27] name="display" name[7,14] value[16,27]
      value: Ident[16,27] value="-webkit-box"
```

## prints {"mode":"beautify"}: code

```
.foo {
  display: -webkit-box;
}

```

## prints {"mode":"minify"}: code

```
.foo{display:-webkit-box}
```

## prints {"mode":"copy"}: code

```
.foo { display: -webkit-box; }
```
