## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] colon[4,5] function[5,8|5,7] delim[8,9] delim[9,10] ident[10,13] comma[13,14] whitespace[14,15] delim[15,16] delim[16,17] ident[17,20] right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] whitespace[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,24] block[22,24]
      prelude[0]: Colon[4,5] value=":"
      prelude[1]: Function[5,21] name="is" name[5,7]
        value[0]: Delim[8,9] value="&"
        value[1]: Delim[9,10] value="."
        value[2]: Ident[10,13] value="foo"
        value[3]: Comma[13,14] value=","
        value[4]: Whitespace[14,15] value=" "
        value[5]: Delim[15,16] value="&"
        value[6]: Delim[16,17] value="."
        value[7]: Ident[17,20] value="bar"
      prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  :is(&.foo, &.bar) {
  }
}

```

## prints {"mode":"copy"}: code

```
a { :is(&.foo, &.bar) {} }
```
