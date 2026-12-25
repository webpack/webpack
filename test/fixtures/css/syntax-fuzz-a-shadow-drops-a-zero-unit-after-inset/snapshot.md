## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,11] colon[11,12] number[12,13]integer whitespace[13,14] number[14,15]integer whitespace[15,16] ident[16,21] comma[21,22] number[22,23]integer whitespace[23,24] dimension[24,27|24,25|25,27]integer comma[27,28] number[28,29]integer whitespace[29,30] number[30,31]integer end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[0,31]
    declarations: Declaration[1,31] name="box-shadow" name[1,11] value[12,31]
      value[0]: Number[12,13] value=0 integer value[12,13]
      value[1]: Whitespace[13,14] value=" "
      value[2]: Number[14,15] value=0 integer value[14,15]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Ident[16,21] value="inset"
      value[5]: Comma[21,22] value=","
      value[6]: Number[22,23] value=0 integer value[22,23]
      value[7]: Whitespace[23,24] value=" "
      value[8]: Dimension[24,27] name="em" value=0 integer name[25,27] value[24,25]
      value[9]: Comma[27,28] value=","
      value[10]: Number[28,29] value=0 integer value[28,29]
      value[11]: Whitespace[29,30] value=" "
      value[12]: Number[30,31] value=0 integer value[30,31]
```

## prints {"mode":"beautify"}: code

```
 {
  box-shadow:
    0 0 inset,
    0 0em,
    0 0;
}

```

## prints {"mode":"minify"}: code

```
{box-shadow:inset 0 0,0 0,0 0}
```

## prints {"mode":"copy"}: code

```
{box-shadow:0 0 inset,0 0em,0 0
```
