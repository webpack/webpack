## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] function[17,23|17,22] number[23,26]number right-parenthesis[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="animation" name[2,11] value[12,27]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Function[17,27] name="steps" name[17,22]
        value: Number[23,26] value=2 value[23,26]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s steps(2.0);
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s steps(2e0)}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s steps(2e0)}
```
