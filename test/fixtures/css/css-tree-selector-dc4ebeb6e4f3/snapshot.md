## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] whitespace[5,7] delim[7,8] ident[8,9] whitespace[9,11] comma[11,12] whitespace[12,14] delim[14,15] ident[15,16] whitespace[16,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="not" name[1,4]
      value[0]: Whitespace[5,7] value="  "
      value[1]: Delim[7,8] value="."
      value[2]: Ident[8,9] value="a"
      value[3]: Whitespace[9,11] value="  "
      value[4]: Comma[11,12] value=","
      value[5]: Whitespace[12,14] value="  "
      value[6]: Delim[14,15] value="."
      value[7]: Ident[15,16] value="b"
      value[8]: Whitespace[16,18] value="  "
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
:not(.a , .b) {
  color: red;
}
```

## prints {"mode":"minify"}: code

```
:not(.a,.b){color:red}
```

## prints {"mode":"copy"}: code

```
:not(  .a  ,  .b  ){color:red}
```
