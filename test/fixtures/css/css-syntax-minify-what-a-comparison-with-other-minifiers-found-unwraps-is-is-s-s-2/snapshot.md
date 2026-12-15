## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,6] comma[6,7] delim[7,8] ident[8,9] whitespace[9,10] ident[10,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] number[20,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[17,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,6] value="s"
      value[2]: Comma[6,7] value=","
      value[3]: Delim[7,8] value="."
      value[4]: Ident[8,9] value="s"
      value[5]: Whitespace[9,10] value=" "
      value[6]: Ident[10,16] value="select"
    declarations: Declaration[18,21] name="x" name[18,19] value[20,21]
      value: Number[20,21] value=1 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
:is(.s, .s select) {
  x: 1;
}

```

## prints {"mode":"minify"}: code

```
:is(.s,.s select){x:1}
```

## prints {"mode":"copy"}: code

```
:is(.s,.s select){x:1}
```
