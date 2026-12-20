## tokenizes: tokens

```
delim[0,1] ident[1,4] left-curly-bracket[4,5] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] delim[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,20] colon[20,21] whitespace[21,22] ident[22,27] semicolon[27,28] whitespace[28,29] right-curly-bracket[29,30] semicolon[30,31] whitespace[31,32] ident[32,35] colon[35,36] ident[36,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] ident[44,49] colon[49,50] whitespace[50,51] ident[51,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[4,59]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    rules[0]: QualifiedRule[6,30] block[13,30]
      prelude[0]: Delim[6,7] value="."
      prelude[1]: Ident[7,10] value="bar"
      prelude[2]: Whitespace[10,11] value=" "
      prelude[3]: Delim[11,12] value="&"
      prelude[4]: Whitespace[12,13] value=" "
      declarations: Declaration[15,27] name="color" name[15,20] value[22,27]
        value: Ident[22,27] value="green"
    rules[1]: QualifiedRule[32,57] block[42,57]
      prelude[0]: Ident[32,35] value="div"
      prelude[1]: Colon[35,36] value=":"
      prelude[2]: Ident[36,41] value="hover"
      prelude[3]: Whitespace[41,42] value=" "
      declarations: Declaration[44,54] name="color" name[44,49] value[51,54]
        value: Ident[51,54] value="red"
```

## prints {"mode":"beautify"}: code

```
.foo {
  .bar & {
    color: green;
  }
  div:hover {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.foo{.bar &{color:green}div:hover{color:red}}
```

## prints {"mode":"copy"}: code

```
.foo{ .bar & { color: green; }; div:hover { color: red; } }
```
