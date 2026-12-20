## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] ident[17,21] whitespace[21,22] function[22,29|22,28] number[29,30]integer comma[30,31] number[31,32]integer right-parenthesis[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="animation" name[2,11] value[12,33]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Ident[17,21] value="ease"
      value[5]: Whitespace[21,22] value=" "
      value[6]: Function[22,33] name="linear" name[22,28]
        value[0]: Number[29,30] value=0 integer value[29,30]
        value[1]: Comma[30,31] value=","
        value[2]: Number[31,32] value=1 integer value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s ease linear(0, 1);
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s ease linear(0,1)}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s ease linear(0,1)}
```
