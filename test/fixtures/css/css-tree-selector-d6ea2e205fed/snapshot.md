## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] whitespace[4,6] delim[6,7] ident[7,8] whitespace[8,10] comma[10,11] whitespace[11,13] delim[13,14] ident[14,15] whitespace[15,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[18,29]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,18] name="is" name[1,3]
      value[0]: Whitespace[4,6] value="  "
      value[1]: Delim[6,7] value="."
      value[2]: Ident[7,8] value="a"
      value[3]: Whitespace[8,10] value="  "
      value[4]: Comma[10,11] value=","
      value[5]: Whitespace[11,13] value="  "
      value[6]: Delim[13,14] value="."
      value[7]: Ident[14,15] value="b"
      value[8]: Whitespace[15,17] value="  "
    declarations: Declaration[19,28] name="color" name[19,24] value[25,28]
      value: Ident[25,28] value="red"
```

## prints {"mode":"beautify"}: code

```
:is(.a , .b) {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
:is(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:is(  .a  ,  .b  ){color:red}
```
