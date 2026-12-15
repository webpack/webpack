## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] right-curly-bracket[6,7] whitespace[7,9] delim[9,10] ident[10,13] whitespace[13,14] left-curly-bracket[14,15] whitespace[15,18] ident[18,28] colon[28,29] whitespace[29,30] ident[30,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules[0]: QualifiedRule[0,7] block[5,7]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="bar"
    prelude[2]: Whitespace[4,5] value=" "
  rules[1]: QualifiedRule[9,39] block[14,39]
    prelude[0]: Delim[9,10] value="."
    prelude[1]: Ident[10,13] value="baz"
    prelude[2]: Whitespace[13,14] value=" "
    declarations: Declaration[18,36] name="background" name[18,28] value[30,36]
      value: Ident[30,36] value="orange"
```

## prints {"mode":"beautify"}: code

```
.bar {
}

.baz {
  background: orange;
}

```

## prints {"mode":"minify"}: code

```
.baz{background:orange}
```

## prints {"mode":"copy"}: code

```
.bar {}

.baz {
  background: orange;
}

```
