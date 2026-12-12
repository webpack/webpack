## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] whitespace[7,9] delim[9,10] ident[10,11] whitespace[11,13] comma[13,14] whitespace[14,16] delim[16,17] ident[17,18] whitespace[18,20] right-parenthesis[20,21] left-curly-bracket[21,22] ident[22,27] colon[27,28] ident[28,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[21,32]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,21] name="where" name[1,6]
      value[0]: Whitespace[7,9] value="  "
      value[1]: Delim[9,10] value="."
      value[2]: Ident[10,11] value="a"
      value[3]: Whitespace[11,13] value="  "
      value[4]: Comma[13,14] value=","
      value[5]: Whitespace[14,16] value="  "
      value[6]: Delim[16,17] value="."
      value[7]: Ident[17,18] value="b"
      value[8]: Whitespace[18,20] value="  "
    declarations: Declaration[22,31] name="color" name[22,27] value[28,31]
      value: Ident[28,31] value="red"
```

## prints {"mode":"beautify"}: code

```
:where(.a , .b) {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
:where(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:where(  .a  ,  .b  ){color:red}
```
