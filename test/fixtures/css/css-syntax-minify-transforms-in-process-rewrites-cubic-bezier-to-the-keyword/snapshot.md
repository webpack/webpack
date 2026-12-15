## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,28] colon[28,29] function[29,42|29,41] number[42,43]integer comma[43,44] number[44,45]integer comma[45,46] number[46,47]integer comma[47,48] number[48,49]integer right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="transition-timing-function" name[2,28] value[29,50]
      value: Function[29,50] name="cubic-bezier" name[29,41]
        value[0]: Number[42,43] value=0 integer value[42,43]
        value[1]: Comma[43,44] value=","
        value[2]: Number[44,45] value=0 integer value[44,45]
        value[3]: Comma[45,46] value=","
        value[4]: Number[46,47] value=1 integer value[46,47]
        value[5]: Comma[47,48] value=","
        value[6]: Number[48,49] value=1 integer value[48,49]
```

## prints {"mode":"beautify"}: code

```
a {
  transition-timing-function: cubic-bezier(0, 0, 1, 1);
}

```

## prints {"mode":"minify"}: code

```
a{transition-timing-function:linear}
```

## prints {"mode":"copy"}: code

```
a{transition-timing-function:cubic-bezier(0,0,1,1)}
```
