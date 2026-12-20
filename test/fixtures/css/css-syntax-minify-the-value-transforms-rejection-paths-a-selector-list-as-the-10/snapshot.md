## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,5] comma[5,6] ident[6,7] right-parenthesis[7,8] whitespace[8,9] ident[9,10] comma[10,11] ident[11,12] left-curly-bracket[12,13] ident[13,16] colon[16,17] number[17,18]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[12,19]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,8] name="is" name[1,3]
      value[0]: Ident[4,5] value="b"
      value[1]: Comma[5,6] value=","
      value[2]: Ident[6,7] value="a"
    prelude[2]: Whitespace[8,9] value=" "
    prelude[3]: Ident[9,10] value="c"
    prelude[4]: Comma[10,11] value=","
    prelude[5]: Ident[11,12] value="d"
    declarations: Declaration[13,18] name="top" name[13,16] value[17,18]
      value: Number[17,18] value=0 integer value[17,18]
```

## prints {"mode":"beautify"}: code

```
:is(b, a) c,
d {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
:is(b,a) c,d{top:0}
```

## prints {"mode":"copy"}: code

```
:is(b,a) c,d{top:0}
```
