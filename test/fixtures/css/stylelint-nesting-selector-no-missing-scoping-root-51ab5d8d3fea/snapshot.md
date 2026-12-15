## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] delim[5,6] ident[6,9] comma[9,10] whitespace[10,11] delim[11,12] delim[12,13] ident[13,16] right-parenthesis[16,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,17] name="is" name[1,3]
      value[0]: Delim[4,5] value="&"
      value[1]: Delim[5,6] value="."
      value[2]: Ident[6,9] value="foo"
      value[3]: Comma[9,10] value=","
      value[4]: Whitespace[10,11] value=" "
      value[5]: Delim[11,12] value="&"
      value[6]: Delim[12,13] value="."
      value[7]: Ident[13,16] value="bar"
    prelude[2]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(&.foo, &.bar) {
}

```

## prints {"mode":"copy"}: code

```
:is(&.foo, &.bar) {}
```
