## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] whitespace[9,11] delim[11,12] ident[12,13] whitespace[13,15] comma[15,16] whitespace[16,18] delim[18,19] ident[19,20] whitespace[20,22] right-parenthesis[22,23] left-curly-bracket[23,24] ident[24,29] colon[29,30] ident[30,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[23,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,23] name="matches" name[1,8]
      value[0]: Whitespace[9,11] value="  "
      value[1]: Delim[11,12] value="."
      value[2]: Ident[12,13] value="a"
      value[3]: Whitespace[13,15] value="  "
      value[4]: Comma[15,16] value=","
      value[5]: Whitespace[16,18] value="  "
      value[6]: Delim[18,19] value="."
      value[7]: Ident[19,20] value="b"
      value[8]: Whitespace[20,22] value="  "
    declarations: Declaration[24,33] name="color" name[24,29] value[30,33]
      value: Ident[30,33] value="red"
```

## prints {"mode":"beautify"}: code

```
:matches(  .a  ,  .b  ) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
:matches(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:matches(  .a  ,  .b  ){color:red}
```
