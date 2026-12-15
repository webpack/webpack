## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,18] colon[18,19] whitespace[19,20] ident[20,23] semicolon[23,24] whitespace[24,25] right-curly-bracket[25,26] whitespace[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: QualifiedRule[0,26] block[2,26]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,23] name="animation-name" name[4,18] value[20,23]
      value: Ident[20,23] value="foo"
```

## prints {"mode":"beautify"}: code

```
a {
  animation-name: foo;
}

```

## prints {"mode":"minify"}: code

```
a{animation-name:foo}
```

## prints {"mode":"copy"}: code

```
a { animation-name: foo; }

```
