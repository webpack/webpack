## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] function[15,19|15,18] ident[19,22] right-parenthesis[22,23] delim[23,24] number[24,25]integer right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="aspect-ratio" name[2,14] value[15,25]
      value[0]: Function[15,23] name="var" name[15,18]
        value: Ident[19,22] value="--x"
      value[1]: Delim[23,24] value="/"
      value[2]: Number[24,25] value=1 integer value[24,25]
```

## prints {"mode":"beautify"}: code

```
a {
  aspect-ratio: var(--x) / 1;
}

```

## prints {"mode":"minify"}: code

```
a{aspect-ratio:var(--x)/1}
```

## prints {"mode":"copy"}: code

```
a{aspect-ratio:var(--x)/1}
```
