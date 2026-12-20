## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] delim[7,8] whitespace[8,9] ident[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] whitespace[14,15] ident[15,18] colon[18,19] whitespace[19,20] number[20,21]integer semicolon[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[13,24]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="c"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Ident[5,6] value="d"
    prelude[6]: Whitespace[6,7] value=" "
    prelude[7]: Delim[7,8] value="+"
    prelude[8]: Whitespace[8,9] value=" "
    prelude[9]: Ident[9,10] value="e"
    prelude[10]: Whitespace[10,11] value=" "
    prelude[11]: Ident[11,12] value="h"
    prelude[12]: Whitespace[12,13] value=" "
    declarations: Declaration[15,21] name="top" name[15,18] value[20,21]
      value: Number[20,21] value=0 integer value[20,21]
```

## prints {"mode":"beautify"}: code

```
a c,
d + e h {
  top: 0;
}

```

## prints {"mode":"minify"}: code

```
a c,d+e h{top:0}
```

## prints {"mode":"copy"}: code

```
a c, d + e h { top: 0; }
```
