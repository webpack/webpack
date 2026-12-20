## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,7] colon[7,8] whitespace[8,9] dimension[9,13|9,10|10,13]integer whitespace[13,14] dimension[14,18|14,15|15,18]integer semicolon[18,19] whitespace[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[2,21]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,18] name="gap" name[4,7] value[9,18]
      value[0]: Dimension[9,13] name="rem" value=1 integer name[10,13] value[9,10]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,18] name="rem" value=1 integer name[15,18] value[14,15]
```

## prints {"mode":"beautify"}: code

```
a {
  gap: 1rem 1rem;
}

```

## prints {"mode":"minify"}: code

```
a{gap:1rem}
```

## prints {"mode":"copy"}: code

```
a { gap: 1rem 1rem; }
```
