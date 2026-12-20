## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,29] colon[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer semicolon[34,35] whitespace[35,36] ident[36,42] colon[42,43] whitespace[43,44] dimension[44,47|44,45|45,47]integer whitespace[47,48] ident[48,53] semicolon[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[2,56]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[4,34] name="border-start-start-radius" name[4,29] value[31,34]
      value: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
    declarations[1]: Declaration[36,53] name="border" name[36,42] value[44,53]
      value[0]: Dimension[44,47] name="px" value=1 integer name[45,47] value[44,45]
      value[1]: Whitespace[47,48] value=" "
      value[2]: Ident[48,53] value="solid"
```

## prints {"mode":"beautify"}: code

```
a {
  border-start-start-radius: 2px;
  border: 1px solid;
}

```

## prints {"mode":"minify"}: code

```
a{border-start-start-radius:2px;border:1px solid}
```

## prints {"mode":"copy"}: code

```
a { border-start-start-radius: 2px; border: 1px solid; }
```
