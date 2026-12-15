## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] comma[11,12] delim[12,13] ident[13,14] right-parenthesis[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[15,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,15] name="MatcheS" name[1,8]
      value[0]: Delim[9,10] value="."
      value[1]: Ident[10,11] value="a"
      value[2]: Comma[11,12] value=","
      value[3]: Delim[12,13] value="."
      value[4]: Ident[13,14] value="b"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## prints {"mode":"beautify"}: code

```
:matches(.a,.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:matches(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:MatcheS(.a,.b){color:red}
```
