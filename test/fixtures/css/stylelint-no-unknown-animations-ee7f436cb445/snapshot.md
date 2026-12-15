## tokenizes: tokens

```
at-keyword[0,18|1,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,26] ident[26,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] ident[30,39] colon[39,40] whitespace[40,41] ident[41,44] whitespace[44,45] dimension[45,47|45,46|46,47]integer whitespace[47,48] ident[48,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,25] name="-webkit-keyframes" name[1,18] block[23,25]
    prelude[0]: Whitespace[18,19] value=" "
    prelude[1]: Ident[19,22] value="foo"
    prelude[2]: Whitespace[22,23] value=" "
  rules[1]: QualifiedRule[26,57] block[28,57]
    prelude[0]: Ident[26,27] value="a"
    prelude[1]: Whitespace[27,28] value=" "
    declarations: Declaration[30,54] name="animation" name[30,39] value[41,54]
      value[0]: Ident[41,44] value="foo"
      value[1]: Whitespace[44,45] value=" "
      value[2]: Dimension[45,47] name="s" value=2 integer name[46,47] value[45,46]
      value[3]: Whitespace[47,48] value=" "
      value[4]: Ident[48,54] value="linear"
```

## prints {"mode":"beautify"}: code

```
@-webkit-keyframes foo {
}
a {
  animation: foo 2s linear;
}

```

## prints {"mode":"minify"}: code

```
@-webkit-keyframes foo{}a{animation:foo 2s linear}
```

## prints {"mode":"copy"}: code

```
@-webkit-keyframes foo {} a { animation: foo 2s linear; }
```
