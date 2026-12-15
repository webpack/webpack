## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] at-keyword[18,28|19,28] whitespace[28,29] ident[29,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,54] colon[54,55] whitespace[55,56] ident[56,59] comma[59,60] whitespace[60,61] ident[61,64] semicolon[64,65] whitespace[65,66] right-curly-bracket[66,67] end=67
```

## parses: tree

```
Stylesheet[0,67]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: AtRule[18,35] name="keyframes" name[19,28] block[33,35]
    prelude[0]: Whitespace[28,29] value=" "
    prelude[1]: Ident[29,32] value="bar"
    prelude[2]: Whitespace[32,33] value=" "
  rules[2]: QualifiedRule[36,67] block[38,67]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
    declarations: Declaration[40,64] name="animation-name" name[40,54] value[56,64]
      value[0]: Ident[56,59] value="foo"
      value[1]: Comma[59,60] value=","
      value[2]: Whitespace[60,61] value=" "
      value[3]: Ident[61,64] value="bar"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
@keyframes bar {
}
a {
  animation-name: foo, bar;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}@keyframes bar{}a{animation-name:foo,bar}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} @keyframes bar {} a { animation-name: foo, bar; }
```
