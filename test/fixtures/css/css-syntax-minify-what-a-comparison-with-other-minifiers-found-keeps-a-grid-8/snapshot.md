## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,21] colon[21,22] string[22,25|23,24] semicolon[25,26] ident[26,44] colon[44,45] function[45,49|45,48] ident[49,52] right-parenthesis[52,53] semicolon[53,54] ident[54,75] colon[75,76] dimension[76,79|76,77|77,79]integer right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[0,80]
  rules: QualifiedRule[0,80] block[1,80]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,25] name="grid-template-areas" name[2,21] value[22,25]
      value: String[22,25] value="a" value[23,24]
    declarations[1]: Declaration[26,53] name="grid-template-rows" name[26,44] value[45,53]
      value: Function[45,53] name="var" name[45,48]
        value: Ident[49,52] value="--r"
    declarations[2]: Declaration[54,79] name="grid-template-columns" name[54,75] value[76,79]
      value: Dimension[76,79] name="fr" value=1 integer name[77,79] value[76,77]
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-areas: "a";
  grid-template-rows: var(--r);
  grid-template-columns: 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-areas:"a";grid-template-rows:var(--r);grid-template-columns:1fr}
```

## prints {"mode":"copy"}: code

```
a{grid-template-areas:"a";grid-template-rows:var(--r);grid-template-columns:1fr}
```
