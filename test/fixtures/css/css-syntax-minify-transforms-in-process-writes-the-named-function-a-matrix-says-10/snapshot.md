## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] function[12,19|12,18] number[19,26]number comma[26,27] number[27,34]number comma[34,35] number[35,43]number comma[43,44] number[44,51]number comma[51,52] number[52,55]integer comma[55,56] number[56,59]integer right-parenthesis[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
  rules: QualifiedRule[0,61] block[1,61]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,60] name="transform" name[2,11] value[12,60]
      value: Function[12,60] name="matrix" name[12,18]
        value[0]: Number[19,26] value=1.41421 value[19,26]
        value[1]: Comma[26,27] value=","
        value[2]: Number[27,34] value=1.41421 value[27,34]
        value[3]: Comma[34,35] value=","
        value[4]: Number[35,43] value=-1.16485 value[35,43]
        value[5]: Comma[43,44] value=","
        value[6]: Number[44,51] value=1.66358 value[44,51]
        value[7]: Comma[51,52] value=","
        value[8]: Number[52,55] value=100 integer value[52,55]
        value[9]: Comma[55,56] value=","
        value[10]: Number[56,59] value=200 integer value[56,59]
```

## prints {"mode":"beautify"}: code

```
a {
  transform: matrix(1.41421, 1.41421, -1.16485, 1.66358, 100, 200);
}

```

## prints {"mode":"minify"}: code

```
a{transform:matrix(1.41421,1.41421,-1.16485,1.66358,100,200)}
```

## prints {"mode":"copy"}: code

```
a{transform:matrix(1.41421,1.41421,-1.16485,1.66358,100,200)}
```
