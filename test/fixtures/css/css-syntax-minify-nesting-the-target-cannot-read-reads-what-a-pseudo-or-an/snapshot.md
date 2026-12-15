## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] ident[7,8] whitespace[8,9] delim[9,10] ident[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] delim[13,14] whitespace[14,15] ident[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[12,28]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="not" name[2,5]
      value[0]: Delim[6,7] value="."
      value[1]: Ident[7,8] value="x"
      value[2]: Whitespace[8,9] value=" "
      value[3]: Delim[9,10] value="."
      value[4]: Ident[10,11] value="y"
    rules: QualifiedRule[13,27] block[16,27]
      prelude[0]: Delim[13,14] value="&"
      prelude[1]: Whitespace[14,15] value=" "
      prelude[2]: Ident[15,16] value="b"
      declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
        value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
a:not(.x .y) {
  & b {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a:not(.x .y){& b{color:red}}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a:not(.x .y) b{color:red}
```

## prints {"mode":"copy"}: code

```
a:not(.x .y){& b{color:red}}
```
