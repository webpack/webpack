## tokenizes: tokens

```
delim[0,1] delim[1,2] delim[2,3] colon[3,4] function[4,7|4,6] colon[7,8] ident[8,13] comma[13,14] whitespace[14,15] colon[15,16] ident[16,21] right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Delim[1,2] value="|"
    prelude[2]: Delim[2,3] value="*"
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,22] name="is" name[4,6]
      value[0]: Colon[7,8] value=":"
      value[1]: Ident[8,13] value="hover"
      value[2]: Comma[13,14] value=","
      value[3]: Whitespace[14,15] value=" "
      value[4]: Colon[15,16] value=":"
      value[5]: Ident[16,21] value="focus"
    prelude[5]: Whitespace[22,23] value=" "
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
*|*:is(:hover, :focus) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
*|*:is(:hover,:focus){color:red}
```

## prints {"mode":"copy"}: code

```
*|*:is(:hover, :focus) {color:red}
```
