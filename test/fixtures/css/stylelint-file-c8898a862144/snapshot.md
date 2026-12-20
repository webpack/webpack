## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,9] ident[9,14] colon[14,15] whitespace[15,16] ident[16,20] semicolon[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,25] delim[25,26] ident[26,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] whitespace[32,34] delim[34,35] ident[35,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,43] ident[43,53] colon[53,54] whitespace[54,55] ident[55,61] semicolon[61,62] whitespace[62,63] right-curly-bracket[63,64] whitespace[64,65] end=65
```

## parses: tree

```
Stylesheet[0,65]
  rules[0]: QualifiedRule[0,23] block[5,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[9,20] name="color" name[9,14] value[16,20]
      value: Ident[16,20] value="pink"
  rules[1]: QualifiedRule[25,32] block[30,32]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,29] value="bar"
    prelude[2]: Whitespace[29,30] value=" "
  rules[2]: QualifiedRule[34,64] block[39,64]
    prelude[0]: Delim[34,35] value="."
    prelude[1]: Ident[35,38] value="baz"
    prelude[2]: Whitespace[38,39] value=" "
    declarations: Declaration[43,61] name="background" name[43,53] value[55,61]
      value: Ident[55,61] value="orange"
```

## prints {"mode":"beautify"}: code

```
.foo {
  color: pink;
}

.bar {
}

.baz {
  background: orange;
}

```

## prints {"mode":"minify"}: code

```
.foo{color:pink}.baz{background:orange}
```

## prints {"mode":"copy"}: code

```
.foo {
  color: pink;
}

.bar {}

.baz {
  background: orange;
}

```
