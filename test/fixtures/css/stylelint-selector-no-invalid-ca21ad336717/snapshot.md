## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] function[5,9|5,8] colon[9,10] function[10,16|10,15] delim[16,17] ident[17,20] colon[20,21] function[21,25|21,24] delim[25,26] ident[26,29] right-parenthesis[29,30] right-parenthesis[30,31] right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[33,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Function[5,32] name="has" name[5,8]
      value[0]: Colon[9,10] value=":"
      value[1]: Function[10,31] name="where" name[10,15]
        value[0]: Delim[16,17] value="."
        value[1]: Ident[17,20] value="bar"
        value[2]: Colon[20,21] value=":"
        value[3]: Function[21,30] name="has" name[21,24]
          value[0]: Delim[25,26] value="."
          value[1]: Ident[26,29] value="baz"
    prelude[4]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:has(:where(.bar:has(.baz))) {
}

```

## prints {"mode":"copy"}: code

```
.foo:has(:where(.bar:has(.baz))) {}
```
