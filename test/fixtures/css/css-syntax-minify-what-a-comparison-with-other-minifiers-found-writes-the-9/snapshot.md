## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,21] whitespace[21,22] function[22,28|22,27] number[28,29]integer right-parenthesis[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[1,31]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,30] name="animation" name[2,11] value[12,30]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,21] value="ease"
      value[5]: Whitespace[21,22] value=" "
      value[6]: Function[22,30] name="steps" name[22,27]
        value: Number[28,29] value=2 integer value[28,29]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s ease steps(2);
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s ease steps(2)}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s ease steps(2)}
```
