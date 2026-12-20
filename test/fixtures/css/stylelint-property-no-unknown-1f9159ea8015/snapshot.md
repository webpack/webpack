## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] ident[7,11] colon[11,12] whitespace[12,13] ident[13,18] semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[5,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    declarations: Declaration[7,18] name="fill" name[7,11] value[13,18]
      value: Ident[13,18] value="black"
```

## prints {"mode":"beautify"}: code

```
.foo {
  fill: black;
}

```

## prints {"mode":"minify"}: code

```
.foo{fill:#000}
```

## prints {"mode":"copy"}: code

```
.foo { fill: black; }
```
