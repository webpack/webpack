## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,8] comma[8,9] whitespace[9,10] colon[10,11] colon[11,12] ident[12,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,19] name="is" name[1,3]
      value[0]: Delim[4,5] value="."
      value[1]: Ident[5,8] value="foo"
      value[2]: Comma[8,9] value=","
      value[3]: Whitespace[9,10] value=" "
      value[4]: Colon[10,11] value=":"
      value[5]: Colon[11,12] value=":"
      value[6]: Ident[12,18] value="before"
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(.foo, ::before) {
}

```

## prints {"mode":"copy"}: code

```
:is(.foo, ::before) {}
```
