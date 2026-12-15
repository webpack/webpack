## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] dimension[14,17|14,16|16,17]number semicolon[17,18] ident[18,37] colon[37,38] ident[38,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[1,43]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,17] name="transition" name[2,12] value[13,17]
      value[0]: Ident[13,14] value="a"
      value[1]: Dimension[14,17] name="s" value=0.2 name[16,17] value[14,16]
    declarations[1]: Declaration[18,42] name="transition-property" name[18,37] value[38,42]
      value: Ident[38,42] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: a 0.2s;
  transition-property: ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a.2s;transition-property:ease}
```

## prints {"mode":"copy"}: code

```
a{transition:a.2s;transition-property:ease}
```
