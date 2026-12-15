## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer number[13,15]integer whitespace[15,16] ident[16,18] whitespace[18,19] delim[19,20] ident[20,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,28] colon[28,29] ident[29,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[22,33]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=0 integer name[12,13] value[11,12]
      value[1]: Number[13,15] value=3 integer value[13,15]
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,18] value="of"
      value[4]: Whitespace[18,19] value=" "
      value[5]: Delim[19,20] value="."
      value[6]: Ident[20,21] value="a"
    declarations: Declaration[23,32] name="color" name[23,28] value[29,32]
      value: Ident[29,32] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(0n + 3 of .a) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(0n+3 of .a){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(0n+3 of .a){color:red}
```
