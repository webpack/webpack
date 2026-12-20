## tokenizes: tokens

```
delim[0,1] ident[1,4] delim[4,5] ident[5,8] whitespace[8,9] left-curly-bracket[9,10] whitespace[10,11] ident[11,16] colon[16,17] whitespace[17,18] ident[18,21] semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] whitespace[24,25] delim[25,26] ident[26,29] delim[29,30] ident[30,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,24] block[9,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Delim[4,5] value="."
    prelude[3]: Ident[5,8] value="bar"
    prelude[4]: Whitespace[8,9] value=" "
    declarations: Declaration[11,21] name="color" name[11,16] value[18,21]
      value: Ident[18,21] value="red"
  rules[1]: QualifiedRule[25,49] block[34,49]
    prelude[0]: Delim[25,26] value="."
    prelude[1]: Ident[26,29] value="bar"
    prelude[2]: Delim[29,30] value="."
    prelude[3]: Ident[30,33] value="foo"
    prelude[4]: Whitespace[33,34] value=" "
    declarations: Declaration[36,46] name="color" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo.bar {
  color: red;
}
.bar.foo {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.bar.foo,.foo.bar{color:red}
```

## prints {"mode":"copy"}: code

```
.foo.bar { color: red; } .bar.foo { color: red; }
```
