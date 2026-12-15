## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] colon[6,7] function[7,11|7,10] delim[11,12] ident[12,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[14,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Delim[3,4] value="."
    prelude[4]: Ident[4,5] value="b"
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Colon[6,7] value=":"
    prelude[7]: Function[7,14] name="not" name[7,10]
      value[0]: Delim[11,12] value="."
      value[1]: Ident[12,13] value="x"
    declarations: Declaration[15,24] name="color" name[15,20] value[21,24]
      value: Ident[21,24] value="red"
```

## prints {"mode":"beautify"}: code

```
.a .b :not(.x) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a .b :not(.x){color:red}
```

## prints {"mode":"copy"}: code

```
.a .b :not(.x){color:red}
```
