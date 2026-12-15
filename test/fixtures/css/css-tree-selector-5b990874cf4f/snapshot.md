## tokenizes: tokens

```
colon[0,1] colon[1,2] function[2,10|2,9] whitespace[10,12] delim[12,13] ident[13,14] delim[14,15] ident[15,16] whitespace[16,18] right-parenthesis[18,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[19,30]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,19] name="slotted" name[2,9]
      value[0]: Whitespace[10,12] value="  "
      value[1]: Delim[12,13] value="."
      value[2]: Ident[13,14] value="a"
      value[3]: Delim[14,15] value="."
      value[4]: Ident[15,16] value="b"
      value[5]: Whitespace[16,18] value="  "
    declarations: Declaration[20,29] name="color" name[20,25] value[26,29]
      value: Ident[26,29] value="red"
```

## prints {"mode":"beautify"}: code

```
::slotted(.a.b) {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
::slotted(.a.b){color:red}
```

## prints {"mode":"copy"}: code

```
::slotted(  .a.b  ){color:red}
```
