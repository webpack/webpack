## tokenizes: tokens

```
ident[0,1] colon[1,2] function[2,6|2,5] delim[6,7] whitespace[7,8] ident[8,11] right-parenthesis[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[13,16]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Function[2,12] name="has" name[2,5]
      value[0]: Delim[6,7] value=">"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Ident[8,11] value="img"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a:has(> img) {
}

```

## prints {"mode":"copy"}: code

```
a:has(> img) { }
```
