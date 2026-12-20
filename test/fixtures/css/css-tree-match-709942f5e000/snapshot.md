## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,10|4,9] dimension[10,14|10,11|11,14]integer comma[14,15] whitespace[15,16] dimension[16,20|16,17|17,20]integer comma[20,21] whitespace[21,22] dimension[22,27|22,23|23,27]integer right-parenthesis[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules: QualifiedRule[0,29] block[1,29]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,28] name="p" name[2,3] value[4,28]
      value: Function[4,28] name="clamp" name[4,9]
        value[0]: Dimension[10,14] name="rad" value=1 integer name[11,14] value[10,11]
        value[1]: Comma[14,15] value=","
        value[2]: Whitespace[15,16] value=" "
        value[3]: Dimension[16,20] name="deg" value=2 integer name[17,20] value[16,17]
        value[4]: Comma[20,21] value=","
        value[5]: Whitespace[21,22] value=" "
        value[6]: Dimension[22,27] name="turn" value=3 integer name[23,27] value[22,23]
```

## prints {"mode":"beautify"}: code

```
a {
  p: clamp(1rad, 2deg, 3turn);
}

```

## prints {"mode":"minify"}: code

```
a{p:clamp(1rad,2deg,3turn)}
```

## prints {"mode":"copy"}: code

```
a{p:clamp(1rad, 2deg, 3turn)}
```
