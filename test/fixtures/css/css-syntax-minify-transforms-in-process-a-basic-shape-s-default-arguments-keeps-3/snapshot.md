## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer whitespace[19,20] ident[20,25] whitespace[25,26] dimension[26,30|26,27|27,30]integer right-parenthesis[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[1,32]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,31] name="clip-path" name[2,11] value[12,31]
      value: Function[12,31] name="inset" name[12,17]
        value[0]: Number[18,19] value=0 integer value[18,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Ident[20,25] value="round"
        value[3]: Whitespace[25,26] value=" "
        value[4]: Dimension[26,30] name="deg" value=0 integer name[27,30] value[26,27]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(0 round 0deg);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(0 round 0deg)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(0 round 0deg)}
```
