## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] delim[10,11] ident[11,12] comma[12,13] delim[13,14] ident[14,15] delim[15,16] ident[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="-moz-any" name[1,9]
      value[0]: Delim[10,11] value="."
      value[1]: Ident[11,12] value="a"
      value[2]: Comma[12,13] value=","
      value[3]: Delim[13,14] value="."
      value[4]: Ident[14,15] value="b"
      value[5]: Delim[15,16] value="."
      value[6]: Ident[16,17] value="c"
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:-moz-any(.a,.b.c) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-moz-any(.a,.b.c){color:red}
```

## prints {"mode":"copy"}: code

```
:-moz-any(.a,.b.c){color:red}
```
