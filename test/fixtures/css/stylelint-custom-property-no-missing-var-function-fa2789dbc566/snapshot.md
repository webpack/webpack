## tokenizes: tokens

```
at-keyword[0,9|1,9] whitespace[9,10] ident[10,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] whitespace[18,19] ident[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] ident[23,28] colon[28,29] whitespace[29,30] function[30,34|30,33] ident[34,39] right-parenthesis[39,40] semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules[0]: AtRule[0,18] name="property" name[1,9] block[16,18]
    prelude[0]: Whitespace[9,10] value=" "
    prelude[1]: Ident[10,15] value="--foo"
    prelude[2]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[19,43] block[21,43]
    prelude[0]: Ident[19,20] value="a"
    prelude[1]: Whitespace[20,21] value=" "
    declarations: Declaration[23,40] name="color" name[23,28] value[30,40]
      value: Function[30,40] name="var" name[30,33]
        value: Ident[34,39] value="--foo"
```

## prints {"mode":"beautify"}: code

```
@property --foo {
}
a {
  color: var(--foo);
}

```

## prints {"mode":"minify"}: code

```
@property --foo{}a{color:var(--foo)}
```

## prints {"mode":"copy"}: code

```
@property --foo {} a { color: var(--foo); }
```
