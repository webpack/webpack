## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] ident[13,30] semicolon[30,31] whitespace[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[2,33]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,30] name="display" name[4,11] value[13,30]
      value: Ident[13,30] value="-moz-inline-stack"
```

## prints {"mode":"beautify"}: code

```
a {
  display: -moz-inline-stack;
}

```

## prints {"mode":"minify"}: code

```
a{display:-moz-inline-stack}
```

## prints {"mode":"copy"}: code

```
a { display: -moz-inline-stack; }
```
