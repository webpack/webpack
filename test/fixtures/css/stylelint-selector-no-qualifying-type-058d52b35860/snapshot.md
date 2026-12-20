## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,10] right-square-bracket[10,11] colon[11,12] function[12,15|12,14] ident[15,16] whitespace[16,17] colon[17,18] ident[18,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: SimpleBlock[0,11] value="["
      value: Ident[1,10] value="attribute"
    prelude[1]: Colon[11,12] value=":"
    prelude[2]: Function[12,24] name="is" name[12,14]
      value[0]: Ident[15,16] value="a"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Colon[17,18] value=":"
      value[3]: Ident[18,23] value="hover"
    prelude[3]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
[attribute]:is(a :hover) {
}

```

## prints {"mode":"copy"}: code

```
[attribute]:is(a :hover) {}
```
