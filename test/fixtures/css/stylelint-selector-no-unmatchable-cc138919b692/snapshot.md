## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] colon[8,9] colon[9,10] ident[10,16] right-parenthesis[16,17] colon[17,18] ident[18,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="a"
      value[4]: Colon[8,9] value=":"
      value[5]: Colon[9,10] value=":"
      value[6]: Ident[10,16] value="before"
    prelude[2]: Colon[17,18] value=":"
    prelude[3]: Ident[18,23] value="hover"
    prelude[4]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, a::before):hover {
}

```

## prints {"mode":"copy"}: code

```
:is(a, a::before):hover {}
```
