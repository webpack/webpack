## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] whitespace[10,12] delim[12,13] ident[13,14] whitespace[14,16] comma[16,17] whitespace[17,19] delim[19,20] ident[20,21] whitespace[21,23] right-parenthesis[23,24] left-curly-bracket[24,25] ident[25,30] colon[30,31] ident[31,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[24,35]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,24] name="-moz-any" name[1,9]
      value[0]: Whitespace[10,12] value="  "
      value[1]: Delim[12,13] value="."
      value[2]: Ident[13,14] value="a"
      value[3]: Whitespace[14,16] value="  "
      value[4]: Comma[16,17] value=","
      value[5]: Whitespace[17,19] value="  "
      value[6]: Delim[19,20] value="."
      value[7]: Ident[20,21] value="b"
      value[8]: Whitespace[21,23] value="  "
    declarations: Declaration[25,34] name="color" name[25,30] value[31,34]
      value: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
:-moz-any(  .a  ,  .b  ) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-moz-any(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:-moz-any(  .a  ,  .b  ){color:red}
```
