## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] right-parenthesis[5,6] whitespace[6,7] ident[7,8] colon[8,9] colon[9,10] colon[10,11] ident[11,17] left-curly-bracket[17,18] ident[18,19] colon[19,20] ident[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[17,22]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,6] name="is" name[1,3]
      value: Ident[4,5] value="a"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,8] value="b"
    prelude[4]: Colon[8,9] value=":"
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Colon[10,11] value=":"
    prelude[7]: Ident[11,17] value="before"
    declarations: Declaration[18,21] name="x" name[18,19] value[20,21]
      value: Ident[20,21] value="y"
```

## prints {"mode":"beautify"}: code

```
:is(a) b:::before {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
a b:::before{x:y}
```

## prints {"mode":"copy"}: code

```
:is(a) b:::before{x:y}
```
