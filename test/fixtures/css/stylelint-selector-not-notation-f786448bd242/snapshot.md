## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] colon[3,4] function[4,8|4,7] ident[8,9] comma[9,10] whitespace[10,11] ident[11,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,1] value="p"
    prelude[1]: Comma[1,2] value=","
    prelude[2]: Whitespace[2,3] value=" "
    prelude[3]: Colon[3,4] value=":"
    prelude[4]: Function[4,15] name="not" name[4,7]
      value[0]: Ident[8,9] value="a"
      value[1]: Comma[9,10] value=","
      value[2]: Whitespace[10,11] value=" "
      value[3]: Ident[11,14] value="div"
    prelude[5]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
p,
:not(a, div) {
}

```

## prints {"mode":"copy"}: code

```
p, :not(a, div) {}
```
