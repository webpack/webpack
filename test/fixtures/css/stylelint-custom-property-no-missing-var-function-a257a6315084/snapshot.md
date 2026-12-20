## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,31] colon[31,32] whitespace[32,33] function[33,41|33,40] ident[41,46] right-parenthesis[46,47] semicolon[47,48] whitespace[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,50] block[21,50]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,47] name="position" name[23,31] value[33,47]
      value: Function[33,47] name="running" name[33,40]
        value: Ident[41,46] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
}
a {
  position: running(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{}a{position:running(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo {} a { position: running(--foo); }
```
