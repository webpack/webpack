## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer whitespace[13,14] ident[14,16] whitespace[16,17] delim[17,18] ident[18,19] whitespace[19,20] delim[20,21] whitespace[21,22] delim[22,23] ident[23,24] right-parenthesis[24,25] left-curly-bracket[25,26] ident[26,31] colon[31,32] ident[32,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[25,36]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,25] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Ident[14,16] value="of"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Delim[17,18] value="."
      value[5]: Ident[18,19] value="a"
      value[6]: Whitespace[19,20] value=" "
      value[7]: Delim[20,21] value=">"
      value[8]: Whitespace[21,22] value=" "
      value[9]: Delim[22,23] value="."
      value[10]: Ident[23,24] value="b"
    declarations: Declaration[26,35] name="color" name[26,31] value[32,35]
      value: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n of .a > .b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(2n of .a>.b){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(2n of .a > .b){color:red}
```
