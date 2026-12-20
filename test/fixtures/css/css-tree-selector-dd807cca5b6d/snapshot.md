## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] dimension[11,13|11,12|12,13]integer number[13,15]integer whitespace[15,16] ident[16,18] whitespace[18,19] ident[19,21] comma[21,22] delim[22,23] ident[23,27] right-parenthesis[27,28] left-curly-bracket[28,29] ident[29,34] colon[34,35] ident[35,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[28,39]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,28] name="nth-child" name[1,10]
      value[0]: Dimension[11,13] name="n" value=2 integer name[12,13] value[11,12]
      value[1]: Number[13,15] value=1 integer value[13,15]
      value[2]: Whitespace[15,16] value=" "
      value[3]: Ident[16,18] value="of"
      value[4]: Whitespace[18,19] value=" "
      value[5]: Ident[19,21] value="li"
      value[6]: Comma[21,22] value=","
      value[7]: Delim[22,23] value="."
      value[8]: Ident[23,27] value="test"
    declarations: Declaration[29,38] name="color" name[29,34] value[35,38]
      value: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 1 of li,.test) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(2n+1 of li,.test){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(2n+1 of li,.test){color:red}
```
