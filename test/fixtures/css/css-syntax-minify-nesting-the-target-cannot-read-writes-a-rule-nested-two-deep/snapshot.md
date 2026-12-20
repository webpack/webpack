## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] delim[12,13] whitespace[13,14] ident[14,15] left-curly-bracket[15,16] delim[16,17] whitespace[17,18] ident[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,31] right-curly-bracket[31,32] right-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    rules: QualifiedRule[12,33] block[15,33]
      prelude[0]: Delim[12,13] value="&"
      prelude[1]: Whitespace[13,14] value=" "
      prelude[2]: Ident[14,15] value="b"
      rules: QualifiedRule[16,32] block[19,32]
        prelude[0]: Delim[16,17] value="&"
        prelude[1]: Whitespace[17,18] value=" "
        prelude[2]: Ident[18,19] value="c"
        declarations: Declaration[20,31] name="color" name[20,25] value[26,31]
          value: Ident[26,31] value="green"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  & b {
    & c {
      color: green;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{color:red;& b{& c{color:green}}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:red}:is(a b) c{color:green}
```

## prints {"mode":"copy"}: code

```
a{color:red;& b{& c{color:green}}}
```
