## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] ident[13,14] whitespace[14,15] delim[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,27] right-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,28] block[16,28]
      prelude[0]: Delim[12,13] value="."
      prelude[1]: Ident[13,14] value="x"
      prelude[2]: Whitespace[14,15] value=" "
      prelude[3]: Delim[15,16] value="&"
      declarations: Declaration[17,27] name="color" name[17,22] value[23,27]
        value: Ident[23,27] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  .x & {
    color: blue;
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;.x &{color:blue}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}.x a{color:blue}
```

## prints {"mode":"copy"}: code

```
a{color:red;.x &{color:blue}}
```
