## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,14] whitespace[14,15] dimension[15,17|15,16|16,17]integer comma[17,18] ident[18,19] whitespace[19,20] dimension[20,22|20,21|21,22]integer semicolon[22,23] ident[23,39] colon[39,40] dimension[40,43|40,42|42,43]number comma[43,44] dimension[44,46|44,45|45,46]integer right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,22] name="transition" name[2,12] value[13,22]
      value[0]: Ident[13,14] value="a"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Dimension[15,17] name="s" value=1 integer name[16,17] value[15,16]
      value[3]: Comma[17,18] value=","
      value[4]: Ident[18,19] value="b"
      value[5]: Whitespace[19,20] value=" "
      value[6]: Dimension[20,22] name="s" value=2 integer name[21,22] value[20,21]
    declarations[1]: Declaration[23,46] name="transition-delay" name[23,39] value[40,46]
      value[0]: Dimension[40,43] name="s" value=0.5 name[42,43] value[40,42]
      value[1]: Comma[43,44] value=","
      value[2]: Dimension[44,46] name="s" value=1 integer name[45,46] value[44,45]
```

## prints {"mode":"beautify"}: code

```
a {
  transition:
    a 1s,
    b 2s;
  transition-delay: 0.5s, 1s;
}

```

## prints {"mode":"minify"}: code

```
a{transition:a 1s.5s,b 2s 1s}
```

## prints {"mode":"copy"}: code

```
a{transition:a 1s,b 2s;transition-delay:.5s,1s}
```
