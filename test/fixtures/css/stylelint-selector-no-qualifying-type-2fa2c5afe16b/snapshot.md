## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,5|2,4] left-square-bracket[5,6] ident[6,15] right-square-bracket[15,16] whitespace[16,17] colon[17,18] ident[18,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,27] block[25,27]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,24] name="is" name[2,4]
      value[0]: SimpleBlock[5,16] value="["
        value: Ident[6,15] value="attribute"
      value[1]: Whitespace[16,17] value=" "
      value[2]: Colon[17,18] value=":"
      value[3]: Ident[18,23] value="hover"
    prelude[3]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
a:is([attribute] :hover) {
}

```

## prints {"mode":"copy"}: code

```
a:is([attribute] :hover) {}
```
