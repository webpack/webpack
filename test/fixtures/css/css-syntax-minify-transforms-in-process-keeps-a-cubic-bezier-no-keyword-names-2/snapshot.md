## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] number[42,43]integer comma[43,44] number[44,45]integer comma[45,46] number[46,47]integer comma[47,48] number[48,49]integer comma[49,50] number[50,51]integer right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="transition-timing-function" name[2,28] value[29,52]
      value: Function[29,52] name="cubic-bezier" name[29,41]
        value[0]: Number[42,43] value=0 integer value[42,43]
        value[1]: Comma[43,44] value=","
        value[2]: Number[44,45] value=0 integer value[44,45]
        value[3]: Comma[45,46] value=","
        value[4]: Number[46,47] value=1 integer value[46,47]
        value[5]: Comma[47,48] value=","
        value[6]: Number[48,49] value=1 integer value[48,49]
        value[7]: Comma[49,50] value=","
        value[8]: Number[50,51] value=1 integer value[50,51]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(0, 0, 1, 1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:cubic-bezier(0,0,1,1,1)}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(0,0,1,1,1)}
```
