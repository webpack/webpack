## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,17] colon[17,18] whitespace[18,19] ident[19,30] whitespace[30,31] ident[31,41] semicolon[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[2,44]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,41] name="offset-anchor" name[4,17] value[19,41]
      value[0]: Ident[19,30] value="block-start"
      value[1]: Whitespace[30,31] value=" "
      value[2]: Ident[31,41] value="inline-end"
```

## prints {"mode":"beautify"}: code

```
a {
  offset-anchor: block-start inline-end;
}

```

## prints {"mode":"minify"}: code

```
a{offset-anchor:block-start inline-end}
```

## prints {"mode":"copy"}: code

```
a { offset-anchor: block-start inline-end; }
```
