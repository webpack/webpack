## tokenizes: tokens

```
colon[0,1] function[1,11|1,10] whitespace[11,13] dimension[13,15|13,14|14,15]integer whitespace[15,17] delim[17,18] whitespace[18,20] number[20,21]integer whitespace[21,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,24] name="nth-child" name[1,10]
      value[0]: Whitespace[11,13] value="  "
      value[1]: Dimension[13,15] name="n" value=2 integer name[14,15] value[13,14]
      value[2]: Whitespace[15,17] value="  "
      value[3]: Delim[17,18] value="+"
      value[4]: Whitespace[18,20] value="  "
      value[5]: Number[20,21] value=1 integer value[20,21]
      value[6]: Whitespace[21,23] value="  "
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
:nth-child(2n + 1) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:nth-child(odd){color:red}
```

## prints {"mode":"copy"}: code

```
:nth-child(  2n  +  1  ){color:red}
```
