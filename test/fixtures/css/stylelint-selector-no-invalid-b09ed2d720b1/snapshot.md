## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] whitespace[6,7] ident[7,8] right-parenthesis[8,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,9] name="is" name[1,3]
      value[0]: Ident[4,5] value="a"
      value[1]: Comma[5,6] value=","
      value[2]: Whitespace[6,7] value=" "
      value[3]: Ident[7,8] value="b"
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
:is(a, b) {
}

```

## prints {"mode":"copy"}: code

```
:is(a, b) {}
```
