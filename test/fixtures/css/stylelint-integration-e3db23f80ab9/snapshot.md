## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,12] colon[12,13] whitespace[13,14] dimension[14,19|14,17|17,19]integer whitespace[19,20] right-curly-bracket[20,21] whitespace[21,22] delim[22,23] ident[23,26] whitespace[26,27] left-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules[0]: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,20] name="width" name[7,12] value[14,19]
      value: Dimension[14,19] name="px" value=200 integer name[17,19] value[14,17]
  rules[1]: QualifiedRule[22,28] block[27,28]
    prelude[0]: Delim[22,23] value="."
    prelude[1]: Ident[23,26] value="bar"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  width: 200px;
}
.bar {
}

```

## prints {"mode":"minify"}: code

```
.foo{width:200px}
```

## prints {"mode":"copy"}: code

```
.foo { width: 200px }
.bar {
```
