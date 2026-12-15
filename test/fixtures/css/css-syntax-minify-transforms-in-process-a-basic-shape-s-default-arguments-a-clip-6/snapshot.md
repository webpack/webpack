## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,18|12,17] number[18,19]integer whitespace[19,20] number[20,21]integer whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] ident[26,31] whitespace[31,32] number[32,33]integer right-parenthesis[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="clip-path" name[2,11] value[12,34]
      value: Function[12,34] name="inset" name[12,17]
        value[0]: Number[18,19] value=0 integer value[18,19]
        value[1]: Whitespace[19,20] value=" "
        value[2]: Number[20,21] value=0 integer value[20,21]
        value[3]: Whitespace[21,22] value=" "
        value[4]: Number[22,23] value=0 integer value[22,23]
        value[5]: Whitespace[23,24] value=" "
        value[6]: Number[24,25] value=0 integer value[24,25]
        value[7]: Whitespace[25,26] value=" "
        value[8]: Ident[26,31] value="round"
        value[9]: Whitespace[31,32] value=" "
        value[10]: Number[32,33] value=0 integer value[32,33]
```

## prints {"mode":"beautify"}: code

```
a {
  clip-path: inset(0 0 0 0 round 0);
}

```

## prints {"mode":"minify"}: code

```
a{clip-path:inset(0)}
```

## prints {"mode":"copy"}: code

```
a{clip-path:inset(0 0 0 0 round 0)}
```
