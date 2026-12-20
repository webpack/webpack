## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,25] colon[25,26] whitespace[26,27] ident[27,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[5,34]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,31] name="overflow-scrolling" name[7,25] value[27,31]
      value: Ident[27,31] value="auto"
```

## prints {"mode":"beautify"}: code

```
.foo {
  overflow-scrolling: auto;
}

```

## prints {"mode":"minify"}: code

```
.foo{overflow-scrolling:auto}
```

## prints {"mode":"copy"}: code

```
.foo { overflow-scrolling: auto; }
```
