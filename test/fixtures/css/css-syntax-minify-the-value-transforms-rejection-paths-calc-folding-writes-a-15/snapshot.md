## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,19|15,18] ident[19,22] right-parenthesis[22,23] whitespace[23,24] delim[24,25] whitespace[25,26] number[26,27]integer right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[1,28]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,27] name="aspect-ratio" name[2,14] value[15,27]
      value[0]: Function[15,23] name="var" name[15,18]
        value: Ident[19,22] value="--a"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Delim[24,25] value="/"
      value[3]: Whitespace[25,26] value=" "
      value[4]: Number[26,27] value=9 integer value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: var(--a) / 9;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:var(--a) / 9}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:var(--a) / 9}
```
