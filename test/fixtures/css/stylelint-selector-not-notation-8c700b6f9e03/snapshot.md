## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] whitespace[5,6] delim[6,7] ident[7,10] whitespace[10,11] comma[11,12] colon[12,13] ident[13,18] whitespace[18,19] right-parenthesis[19,20] colon[20,21] function[21,25|21,24] ident[25,26] comma[26,27] ident[27,30] right-parenthesis[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[32,34]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,20] name="not" name[1,4]
      value[0]: Whitespace[5,6] value=" "
      value[1]: Delim[6,7] value="."
      value[2]: Ident[7,10] value="foo"
      value[3]: Whitespace[10,11] value=" "
      value[4]: Comma[11,12] value=","
      value[5]: Colon[12,13] value=":"
      value[6]: Ident[13,18] value="hover"
      value[7]: Whitespace[18,19] value=" "
    prelude[2]: Colon[20,21] value=":"
    prelude[3]: Function[21,31] name="not" name[21,24]
      value[0]: Ident[25,26] value="a"
      value[1]: Comma[26,27] value=","
      value[2]: Ident[27,30] value="div"
    prelude[4]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
:not(.foo, :hover):not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
:not( .foo ,:hover ):not(a,div) {}
```
