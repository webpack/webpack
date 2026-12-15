## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] ident[11,13] whitespace[13,14] delim[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[16,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,16] name="nth-child" name[1,10]
      value[0]: Ident[11,13] value="-n"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="-"
    declarations: Declaration[17,26] name="color" name[17,22] value[23,26]
      value: Ident[23,26] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(-n -) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(-n -){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(-n -){color:red}
```
