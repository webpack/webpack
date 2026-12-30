## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,25] semicolon[25,26] delim[26,27] ident[27,28] left-curly-bracket[28,29] ident[29,30] colon[30,31] ident[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] whitespace[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,15] block[4,15]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
      declarations: Declaration[5,14] name="color" name[5,10] value[11,14]
        value: Ident[11,14] value="red"
    rules[1]: QualifiedRule[26,33] block[28,33]
      prelude[0]: Delim[26,27] value="."
      prelude[1]: Ident[27,28] value="y"
      declarations: Declaration[29,32] name="a" name[29,30] value[31,32]
        value: Ident[31,32] value="b"
    declarations: Declaration[15,25] name="color" name[15,20] value[21,25]
      value: Ident[21,25] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
    color: red;
  }
  color: blue;
  .y {
    a: b;
  }
}

```

## prints {"mode":"minify"}: code

```
a{.x{color:red}color:blue;.y{a:b}}
```

## prints {"mode":"copy"}: code

```
a{.x{color:red}color:blue;.y{a:b}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a .x{color:red}a{color:blue}a .y{a:b}
```
