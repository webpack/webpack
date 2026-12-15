## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,31] colon[31,32] whitespace[32,33] function[33,39|33,38] number[39,41]integer comma[41,42] whitespace[42,43] ident[43,46] right-parenthesis[46,47] whitespace[47,48] dimension[48,50|48,49|49,50]integer whitespace[50,51] ident[51,54] semicolon[54,55] whitespace[55,56] right-curly-bracket[56,57] end=57
```

## parses: tree

```
Stylesheet[0,57]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,57] block[20,57]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,54] name="animation" name[22,31] value[33,54]
      value[0]: Function[33,47] name="steps" name[33,38]
        value[0]: Number[39,41] value=12 integer value[39,41]
        value[1]: Comma[41,42] value=","
        value[2]: Whitespace[42,43] value=" "
        value[3]: Ident[43,46] value="end"
      value[1]: Whitespace[47,48] value=" "
      value[2]: Dimension[48,50] name="s" value=2 integer name[49,50] value[48,49]
      value[3]: Whitespace[50,51] value=" "
      value[4]: Ident[51,54] value="foo"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation: steps(12, end) 2s foo;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation:steps(12)2s foo}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation: steps(12, end) 2s foo; }
```
