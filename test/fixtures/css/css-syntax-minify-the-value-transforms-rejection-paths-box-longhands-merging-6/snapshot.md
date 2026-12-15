## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer whitespace[16,17] function[17,30|17,29] number[30,31]integer comma[31,32] number[32,33]integer comma[33,34] number[34,35]integer comma[35,36] number[36,37]integer right-parenthesis[37,38] semicolon[38,39] ident[39,64] colon[64,65] function[65,71|65,70] number[71,72]integer right-parenthesis[72,73] right-curly-bracket[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
  rules: QualifiedRule[0,74] block[1,74]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,38] name="animation" name[2,11] value[12,38]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Whitespace[16,17] value=" "
      value[4]: Function[17,38] name="cubic-bezier" name[17,29]
        value[0]: Number[30,31] value=0 integer value[30,31]
        value[1]: Comma[31,32] value=","
        value[2]: Number[32,33] value=0 integer value[32,33]
        value[3]: Comma[33,34] value=","
        value[4]: Number[34,35] value=1 integer value[34,35]
        value[5]: Comma[35,36] value=","
        value[6]: Number[36,37] value=1 integer value[36,37]
    declarations[1]: Declaration[39,73] name="animation-timing-function" name[39,64] value[65,73]
      value: Function[65,73] name="steps" name[65,70]
        value: Number[71,72] value=2 integer value[71,72]
```

## prints {"mode":"beautify"}: code

```
a {
  animation: x 1s cubic-bezier(0, 0, 1, 1);
  animation-timing-function: steps(2);
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s steps(2)}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s cubic-bezier(0,0,1,1);animation-timing-function:steps(2)}
```
