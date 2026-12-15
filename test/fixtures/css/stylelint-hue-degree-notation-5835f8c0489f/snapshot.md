## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] dimension[15,21|15,18|18,21]integer comma[21,22] whitespace[22,23] percentage[23,26|23,25]integer comma[26,27] whitespace[27,28] percentage[28,31|28,30]integer right-parenthesis[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,32]
      value: Function[11,32] name="hsl" name[11,14]
        value[0]: Dimension[15,21] name="deg" value=270 integer name[18,21] value[15,18]
        value[1]: Comma[21,22] value=","
        value[2]: Whitespace[22,23] value=" "
        value[3]: Percentage[23,26] value=60 integer value[23,25]
        value[4]: Comma[26,27] value=","
        value[5]: Whitespace[27,28] value=" "
        value[6]: Percentage[28,31] value=50 integer value[28,30]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(270deg, 60%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(270deg,60%,50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(270deg, 60%, 50%) }
```
