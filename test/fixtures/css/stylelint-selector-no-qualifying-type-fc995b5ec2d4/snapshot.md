## tokenizes: tokens

```
ident[0,1] delim[1,2] ident[2,7] colon[7,8] function[8,11|8,10] comma[11,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Delim[1,2] value="."
    prelude[2]: Ident[2,7] value="class"
    prelude[3]: Colon[7,8] value=":"
    prelude[4]: Function[8,13] name="is" name[8,10]
      value: Comma[11,12] value=","
    prelude[5]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
a.class:is(,) {
}

```

## prints {"mode":"copy"}: code

```
a.class:is(,) {}
```
