## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,6] colon[6,7] function[7,11|7,10] ident[11,12] whitespace[12,13] comma[13,14] whitespace[14,15] ident[15,18] right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Ident[3,6] value="img"
    prelude[4]: Colon[6,7] value=":"
    prelude[5]: Function[7,19] name="not" name[7,10]
      value[0]: Ident[11,12] value="a"
      value[1]: Whitespace[12,13] value="\n"
      value[2]: Comma[13,14] value=","
      value[3]: Whitespace[14,15] value=" "
      value[4]: Ident[15,18] value="div"
    prelude[6]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
p,
img:not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
p, img:not(a
, div) {}
```
