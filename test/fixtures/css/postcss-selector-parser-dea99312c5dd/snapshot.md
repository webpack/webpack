## tokenizes: tokens

```
delim[0,1] left-square-bracket[1,2] ident[2,6] right-square-bracket[6,7] whitespace[7,8] delim[8,9] colon[9,10] function[10,14|10,13] delim[14,15] delim[15,16] ident[16,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: SimpleBlock[1,7] value="["
      value: Ident[2,6] value="href"
    prelude[2]: Whitespace[7,8] value=" "
    prelude[3]: Delim[8,9] value="*"
    prelude[4]: Colon[9,10] value=":"
    prelude[5]: Function[10,22] name="not" name[10,13]
      value[0]: Delim[14,15] value="*"
      value[1]: Delim[15,16] value="."
      value[2]: Ident[16,21] value="green"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
*[href] *:not(*.green) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
[href] :not(.green){color:red}
```

## prints {"mode":"copy"}: code

```
*[href] *:not(*.green){color:red}
```
