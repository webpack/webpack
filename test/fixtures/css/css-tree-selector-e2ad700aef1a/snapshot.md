## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] whitespace[13,15] delim[15,16] ident[16,17] whitespace[17,19] comma[19,20] whitespace[20,22] delim[22,23] ident[23,24] whitespace[24,26] right-parenthesis[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] ident[34,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[27,38]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,27] name="-webkit-any" name[1,12]
      value[0]: Whitespace[13,15] value="  "
      value[1]: Delim[15,16] value="."
      value[2]: Ident[16,17] value="a"
      value[3]: Whitespace[17,19] value="  "
      value[4]: Comma[19,20] value=","
      value[5]: Whitespace[20,22] value="  "
      value[6]: Delim[22,23] value="."
      value[7]: Ident[23,24] value="b"
      value[8]: Whitespace[24,26] value="  "
    declarations: Declaration[28,37] name="color" name[28,33] value[34,37]
      value: Ident[34,37] value="red"
```

## prints {"mode":"beautify"}: code

```
:-webkit-any(  .a  ,  .b  ) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:-webkit-any(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:-webkit-any(  .a  ,  .b  ){color:red}
```
