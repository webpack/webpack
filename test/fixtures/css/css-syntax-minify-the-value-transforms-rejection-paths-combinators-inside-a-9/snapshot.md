## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] delim[3,4] colon[4,5] function[5,11|5,10] delim[11,12] ident[12,13] whitespace[13,14] delim[14,15] whitespace[15,16] delim[16,17] ident[17,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[2,31]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    rules: QualifiedRule[3,30] block[19,30]
      prelude[0]: Delim[3,4] value="&"
      prelude[1]: Colon[4,5] value=":"
      prelude[2]: Function[5,19] name="where" name[5,10]
        value[0]: Delim[11,12] value="."
        value[1]: Ident[12,13] value="a"
        value[2]: Whitespace[13,14] value=" "
        value[3]: Delim[14,15] value=">"
        value[4]: Whitespace[15,16] value=" "
        value[5]: Delim[16,17] value="."
        value[6]: Ident[17,18] value="b"
      declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
        value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
.x {
  &:where(.a > .b) {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
.x{&:where(.a>.b){color:red}}
```

## prints {"mode":"copy"}: code

```
.x{&:where(.a > .b){color:red}}
```
