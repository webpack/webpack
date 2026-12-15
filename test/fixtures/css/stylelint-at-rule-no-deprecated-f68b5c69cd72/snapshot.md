## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] at-keyword[4,10|5,10] whitespace[10,11] ident[11,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: AtRule[4,16] name="apply" name[5,10]
      prelude[0]: Whitespace[10,11] value=" "
      prelude[1]: Ident[11,16] value="--foo"
```

## prints {"mode":"beautify"}: code

```
a {
  @apply --foo;
}

```

## prints {"mode":"minify"}: code

```
a{@apply --foo}
```

## prints {"mode":"copy"}: code

```
a { @apply --foo; }
```
