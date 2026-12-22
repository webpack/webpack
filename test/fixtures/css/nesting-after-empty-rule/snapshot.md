## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] ident[6,11] colon[11,12] ident[12,15] semicolon[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,20] colon[20,21] ident[21,22] right-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    rules[0]: QualifiedRule[2,6] block[4,6]
      prelude[0]: Delim[2,3] value="."
      prelude[1]: Ident[3,4] value="x"
    rules[1]: QualifiedRule[16,23] block[18,23]
      prelude[0]: Delim[16,17] value="."
      prelude[1]: Ident[17,18] value="y"
      declarations: Declaration[19,22] name="a" name[19,20] value[21,22]
        value: Ident[21,22] value="b"
    declarations: Declaration[6,15] name="color" name[6,11] value[12,15]
      value: Ident[12,15] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  .x {
  }
  color: red;
  .y {
    a: b;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.y{a:b}}
```

## prints {"mode":"copy"}: code

```
a{.x{}color:red;.y{a:b}}

```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:red}a .y{a:b}
```
