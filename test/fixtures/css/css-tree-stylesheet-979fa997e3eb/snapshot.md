## tokenizes: tokens

```
ident[0,4] colon[4,5] function[5,9|5,8] left-square-bracket[9,10] ident[10,11] delim[11,12] ident[12,13] right-square-bracket[13,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Colon[4,5] value=":"
    prelude[2]: Function[5,15] name="not" name[5,8]
      value: SimpleBlock[9,14] value="["
        value[0]: Ident[10,11] value="x"
        value[1]: Delim[11,12] value="|"
        value[2]: Ident[12,13] value="x"
    prelude[3]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
body:not([x|x]) {
}

```

## prints {"mode":"copy"}: code

```
body:not([x|x]) {}
```
