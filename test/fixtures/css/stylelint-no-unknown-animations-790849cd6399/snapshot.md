## tokenizes: tokens

```
at-keyword[0,10|1,10] whitespace[10,11] ident[11,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] whitespace[17,18] ident[18,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,36] colon[36,37] whitespace[37,38] ident[38,42] comma[42,43] whitespace[43,44] ident[44,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,17] name="keyframes" name[1,10] block[15,17]
    prelude[0]: Whitespace[10,11] value=" "
    prelude[1]: Ident[11,14] value="foo"
    prelude[2]: Whitespace[14,15] value=" "
  rules[1]: QualifiedRule[18,50] block[20,50]
    prelude[0]: Ident[18,19] value="a"
    prelude[1]: Whitespace[19,20] value=" "
    declarations: Declaration[22,47] name="animation-name" name[22,36] value[38,47]
      value[0]: Ident[38,42] value="none"
      value[1]: Comma[42,43] value=","
      value[2]: Whitespace[43,44] value=" "
      value[3]: Ident[44,47] value="foo"
```

## prints {"mode":"beautify"}: code

```
@keyframes foo {
}
a {
  animation-name: none, foo;
}

```

## prints {"mode":"minify"}: code

```
@keyframes foo{}a{animation-name:none,foo}
```

## prints {"mode":"copy"}: code

```
@keyframes foo {} a { animation-name: none, foo; }
```
