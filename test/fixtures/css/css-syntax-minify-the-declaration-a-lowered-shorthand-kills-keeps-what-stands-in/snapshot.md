## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] dimension[6,9|6,7|7,9]integer semicolon[9,10] ident[10,13] colon[13,14] dimension[14,17|14,15|15,17]integer whitespace[17,18] dimension[18,21|18,19|19,21]integer right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[1,22]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,9] name="gap" name[2,5] value[6,9]
      value: Dimension[6,9] name="px" value=1 integer name[7,9] value[6,7]
    declarations[1]: Declaration[10,21] name="gap" name[10,13] value[14,21]
      value[0]: Dimension[14,17] name="px" value=1 integer name[15,17] value[14,15]
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,21] name="px" value=2 integer name[19,21] value[18,19]
```

## prints {"mode":"beautify"}: code

```
a {
  gap: 1px;
  gap: 1px 2px;
}

```

## prints {"mode":"minify"}: code

```
a{gap:1px;gap:1px 2px}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{gap:1px;gap:1px 2px}
```

## prints {"mode":"copy"}: code

```
a{gap:1px;gap:1px 2px}
```
