## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,17] colon[17,18] function[18,22|18,21] ident[22,25] right-parenthesis[25,26] whitespace[26,27] ident[27,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="background-size" name[2,17] value[18,31]
      value[0]: Function[18,26] name="var" name[18,21]
        value: Ident[22,25] value="--x"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Ident[27,31] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  background-size: var(--x) auto;
}

```

## prints {"mode":"minify"}: code

```
a{background-size:var(--x) auto}
```

## prints {"mode":"copy"}: code

```
a{background-size:var(--x) auto}
```
