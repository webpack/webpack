## tokenizes: tokens

```
colon[0,1] function[1,16|1,15] delim[16,17] ident[17,18] whitespace[18,19] delim[19,20] whitespace[20,21] number[21,22]integer right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="nth-last-child" name[1,15]
      value[0]: Delim[16,17] value="+"
      value[1]: Ident[17,18] value="n"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Delim[19,20] value="-"
      value[4]: Whitespace[20,21] value=" "
      value[5]: Number[21,22] value=2 integer value[21,22]
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-last-child(+n - 2) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-last-child(n){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-last-child(+n - 2){color:red}
```
