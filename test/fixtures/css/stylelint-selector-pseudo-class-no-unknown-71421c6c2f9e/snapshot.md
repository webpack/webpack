## tokenizes: tokens

```
colon[0,1] ident[1,8] comma[8,9] whitespace[9,10] colon[10,11] ident[11,18] comma[18,19] whitespace[19,20] colon[20,21] ident[21,30] comma[30,31] whitespace[31,32] colon[32,33] ident[33,46] comma[46,47] whitespace[47,48] colon[48,49] ident[49,54] whitespace[54,55] left-curly-bracket[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules: QualifiedRule[0,57] block[55,57]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,8] value="seeking"
    prelude[2]: Comma[8,9] value=","
    prelude[3]: Whitespace[9,10] value=" "
    prelude[4]: Colon[10,11] value=":"
    prelude[5]: Ident[11,18] value="stalled"
    prelude[6]: Comma[18,19] value=","
    prelude[7]: Whitespace[19,20] value=" "
    prelude[8]: Colon[20,21] value=":"
    prelude[9]: Ident[21,30] value="buffering"
    prelude[10]: Comma[30,31] value=","
    prelude[11]: Whitespace[31,32] value=" "
    prelude[12]: Colon[32,33] value=":"
    prelude[13]: Ident[33,46] value="volume-locked"
    prelude[14]: Comma[46,47] value=","
    prelude[15]: Whitespace[47,48] value=" "
    prelude[16]: Colon[48,49] value=":"
    prelude[17]: Ident[49,54] value="muted"
    prelude[18]: Whitespace[54,55] value=" "
```

## prints {"mode":"beautify"}: code

```
:seeking,
:stalled,
:buffering,
:volume-locked,
:muted {
}

```

## prints {"mode":"copy"}: code

```
:seeking, :stalled, :buffering, :volume-locked, :muted {}
```
