## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] whitespace[9,10] delim[10,11] whitespace[11,12] delim[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="where" name[1,6]
      value[0]: Delim[7,8] value="."
      value[1]: Ident[8,9] value="a"
      value[2]: Whitespace[9,10] value=" "
      value[3]: Delim[10,11] value=">"
      value[4]: Whitespace[11,12] value=" "
      value[5]: Delim[12,13] value="."
      value[6]: Ident[13,14] value="b"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(.a > .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:where(.a>.b){color:red}
```

## prints {"mode":"copy"}: code

```
:where(.a > .b){color:red}
```
