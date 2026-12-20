## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] at-keyword[27,37|28,37] whitespace[37,38] ident[38,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="animation-name" name[4,18] value[20,23]
      value: Ident[20,23] value="foo"
  rules[1]: AtRule[27,44] name="keyframes" name[28,37] block[42,44]
    prelude[0]: Whitespace[37,38] value=" "
    prelude[1]: Ident[38,41] value="foo"
    prelude[2]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: foo;
}
@keyframes foo {
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:foo}@keyframes foo{}
```

## prints {"mode":"copy"}: code

```
a { animation-name: foo; } @keyframes foo {}
```
