## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,11] colon[11,12] ident[12,13] whitespace[13,14] dimension[14,16|14,15|15,16]integer comma[16,17] ident[17,18] whitespace[18,19] dimension[19,21|19,20|20,21]integer semicolon[21,22] ident[22,37] colon[37,38] dimension[38,41|38,40|40,41]number comma[41,42] dimension[42,44|42,43|43,44]integer right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[1,45]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,21] name="animation" name[2,11] value[12,21]
      value[0]: Ident[12,13] value="x"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Dimension[14,16] name="s" value=1 integer name[15,16] value[14,15]
      value[3]: Comma[16,17] value=","
      value[4]: Ident[17,18] value="y"
      value[5]: Whitespace[18,19] value=" "
      value[6]: Dimension[19,21] name="s" value=2 integer name[20,21] value[19,20]
    declarations[1]: Declaration[22,44] name="animation-delay" name[22,37] value[38,44]
      value[0]: Dimension[38,41] name="s" value=0.5 name[40,41] value[38,40]
      value[1]: Comma[41,42] value=","
      value[2]: Dimension[42,44] name="s" value=1 integer name[43,44] value[42,43]
```

## prints {"mode":"beautify"}: code

```
a {
  animation:
    x 1s,
    y 2s;
  animation-delay: 0.5s, 1s;
}

```

## prints {"mode":"minify"}: code

```
a{animation:x 1s.5s,y 2s 1s}
```

## prints {"mode":"copy"}: code

```
a{animation:x 1s,y 2s;animation-delay:.5s,1s}
```
