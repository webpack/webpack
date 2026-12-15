## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,35] colon[35,36] whitespace[36,37] ident[37,47] whitespace[47,48] ident[48,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,56] block[21,56]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,53] name="position-try" name[23,35] value[37,53]
      value[0]: Ident[37,47] value="most-width"
      value[1]: Whitespace[47,48] value=" "
      value[2]: Ident[48,53] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
}
a {
  position-try: most-width --foo;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{}a{position-try:most-width --foo}
```

## prints {"mode":"copy"}: code

```
@property --foo {} a { position-try: most-width --foo; }
```
