## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] ident[33,36] whitespace[36,37] dimension[37,39|37,38|38,39]integer whitespace[39,40] ident[40,44] whitespace[44,45] dimension[45,49|45,48|48,49]number whitespace[49,50] number[50,51]integer whitespace[51,52] ident[52,56] semicolon[56,57] whitespace[57,58] right-curly-bracket[58,59] end=59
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
      value[0]: Ident[33,36] value="foo"
      value[1]: Whitespace[36,37] value=" "
      value[2]: Dimension[37,39] name="s" value=1 integer name[38,39] value[37,38]
      value[3]: Whitespace[39,40] value=" "
      value[4]: Ident[40,44] value="ease"
      value[5]: Whitespace[44,45] value=" "
      value[6]: Dimension[45,49] name="s" value=0.2 name[48,49] value[45,48]
      value[7]: Whitespace[49,50] value=" "
      value[8]: Number[50,51] value=1 integer value[50,51]
      value[9]: Whitespace[51,52] value=" "
      value[10]: Ident[52,56] value="both"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: foo 1s ease 0.2s 1 both;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:foo 1s.2s both}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation: foo 1s ease 0.2s 1 both; }
```
