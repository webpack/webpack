## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,15] colon[15,16] dimension[16,19|16,17|17,19]integer whitespace[19,20] dimension[20,23|20,21|21,23]integer whitespace[23,24] delim[24,25] whitespace[25,26] dimension[26,29|26,27|27,29]integer whitespace[29,30] dimension[30,33|30,31|31,33]integer right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[1,34]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,33] name="border-radius" name[2,15] value[16,33]
      value[0]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
      value[1]: Whitespace[19,20] value=" "
      value[2]: Dimension[20,23] name="px" value=2 integer name[21,23] value[20,21]
      value[3]: Whitespace[23,24] value=" "
      value[4]: Delim[24,25] value="/"
      value[5]: Whitespace[25,26] value=" "
      value[6]: Dimension[26,29] name="px" value=3 integer name[27,29] value[26,27]
      value[7]: Whitespace[29,30] value=" "
      value[8]: Dimension[30,33] name="px" value=4 integer name[31,33] value[30,31]
```

## prints {"mode":"beautify"}: code

```
a {
  border-radius: 1px 2px / 3px 4px;
}

```

## prints {"mode":"minify"}: code

```
a{border-radius:1px 2px/3px 4px}
```

## prints {"mode":"copy"}: code

```
a{border-radius:1px 2px / 3px 4px}
```
