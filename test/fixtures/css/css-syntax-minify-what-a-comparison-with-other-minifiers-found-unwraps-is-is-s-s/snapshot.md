## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] colon[4,5] function[5,8|5,7] delim[8,9] ident[9,10] right-parenthesis[10,11] comma[11,12] delim[12,13] ident[13,14] whitespace[14,15] ident[15,21] right-parenthesis[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] number[25,26]integer right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[22,27]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,22] name="is" name[1,3]
      value[0]: Colon[4,5] value=":"
      value[1]: Function[5,11] name="is" name[5,7]
        value[0]: Delim[8,9] value="."
        value[1]: Ident[9,10] value="s"
      value[2]: Comma[11,12] value=","
      value[3]: Delim[12,13] value="."
      value[4]: Ident[13,14] value="s"
      value[5]: Whitespace[14,15] value=" "
      value[6]: Ident[15,21] value="select"
    declarations: Declaration[23,26] name="x" name[23,24] value[25,26]
      value: Number[25,26] value=1 integer value[25,26]
```

## prints {"mode":"beautify"}: code

```
:is(:is(.s), .s select) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
:is(.s,.s select){x:1}
```

## prints {"mode":"copy"}: code

```
:is(:is(.s),.s select){x:1}
```
