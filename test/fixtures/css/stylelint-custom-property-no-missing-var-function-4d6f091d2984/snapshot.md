## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,43] colon[43,44] whitespace[44,45] ident[45,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,53] block[21,53]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,50] name="scroll-timeline-name" name[23,43] value[45,50]
      value: Ident[45,50] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
}
a {
  scroll-timeline-name: --foo;
}

```

## prints {"mode":"minify"}: code

```
@property --foo{}a{scroll-timeline-name:--foo}
```

## prints {"mode":"copy"}: code

```
@property --foo {} a { scroll-timeline-name: --foo; }
```
