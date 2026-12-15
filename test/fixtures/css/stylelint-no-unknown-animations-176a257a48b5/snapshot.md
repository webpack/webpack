## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] function[33,37|33,36] ident[37,54] right-parenthesis[54,55] whitespace[55,56] dimension[56,58|56,57|57,58]integer whitespace[58,59] ident[59,65] semicolon[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,68] block[20,68]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,65] name="animation" name[22,31] value[33,65]
      value[0]: Function[33,55] name="var" name[33,36]
        value: Ident[37,54] value="--custom-property"
      value[1]: Whitespace[55,56] value=" "
      value[2]: Dimension[56,58] name="s" value=2 integer name[57,58] value[56,57]
      value[3]: Whitespace[58,59] value=" "
      value[4]: Ident[59,65] value="linear"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: var(--custom-property) 2s linear;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:var(--custom-property)2s linear}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation: var(--custom-property) 2s linear; }
```
