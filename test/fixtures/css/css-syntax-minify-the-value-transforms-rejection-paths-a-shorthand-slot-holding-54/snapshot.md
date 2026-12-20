## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,17] whitespace[17,18] dimension[18,20|18,19|19,20]integer whitespace[20,21] ident[21,25] comma[25,26] ident[26,30] whitespace[30,31] dimension[31,33|31,32|32,33]integer whitespace[33,34] ident[34,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transition" name[2,12] value[13,38]
      value[0]: Ident[13,17] value="ease"
      value[1]: Whitespace[17,18] value=" "
      value[2]: Dimension[18,20] name="s" value=1 integer name[19,20] value[18,19]
      value[3]: Whitespace[20,21] value=" "
      value[4]: Ident[21,25] value="ease"
      value[5]: Comma[25,26] value=","
      value[6]: Ident[26,30] value="ease"
      value[7]: Whitespace[30,31] value=" "
      value[8]: Dimension[31,33] name="s" value=2 integer name[32,33] value[31,32]
      value[9]: Whitespace[33,34] value=" "
      value[10]: Ident[34,38] value="ease"
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    ease 1s ease,
    ease 2s ease;
}

```

## prints {"mode":"minify"}: code

```
a{transition:ease 1s ease,ease 2s ease}
```

## prints {"mode":"copy"}: code

```
a{transition:ease 1s ease,ease 2s ease}
```
