## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] ident[33,36] whitespace[36,37] dimension[37,39|37,38|38,39]integer whitespace[39,40] ident[40,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: AtRule[0,17] name="KEYFRAMES" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,49] block[20,49]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,46] name="animation" name[22,31] value[33,46]
      value[0]: Ident[33,36] value="foo"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Dimension[37,39] name="s" value=2 integer name[38,39] value[37,38]
      value[3]: Whitespace[39,40] value=" "
      value[4]: Ident[40,46] value="linear"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: foo 2s linear;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:foo 2s linear}
```

## prints {"mode":"copy"}: code

```
@KEYFRAMES foo {} a { animation: foo 2s linear; }
```
