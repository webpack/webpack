## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] ident[33,39] whitespace[39,40] ident[40,43] whitespace[43,44] dimension[44,46|44,45|45,46]integer whitespace[46,47] ident[47,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,59] block[20,59]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,56] name="animation" name[22,31] value[33,56]
      value[0]: Ident[33,39] value="linear"
      value[1]: Whitespace[39,40] value=" "
      value[2]: Ident[40,43] value="foo"
      value[3]: Whitespace[43,44] value=" "
      value[4]: Dimension[44,46] name="s" value=2 integer name[45,46] value[44,45]
      value[5]: Whitespace[46,47] value=" "
      value[6]: Ident[47,56] value="backwards"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: linear foo 2s backwards;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:linear foo 2s backwards}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation: linear foo 2s backwards; }
```
