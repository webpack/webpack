## tokenizes: tokens

```
hash[0,2|1,2]# comma[2,3] ident[3,4] left-square-bracket[4,5] ident[5,6] right-square-bracket[6,7] left-curly-bracket[7,8] ident[8,13] colon[13,14] dimension[14,18|14,16|16,18]integer semicolon[18,19] ident[19,25] colon[25,26] dimension[26,31|26,29|29,31]number semicolon[31,32] ident[32,39] colon[39,40] number[40,41]integer semicolon[41,42] ident[42,47] colon[47,48] hash[48,52|49,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[7,53]
    prelude[0]: Hash[0,2] value="a" id name[1,2]
    prelude[1]: Comma[2,3] value=","
    prelude[2]: Ident[3,4] value="a"
    prelude[3]: SimpleBlock[4,7] value="["
      value: Ident[5,6] value="b"
    declarations[0]: Declaration[8,18] name="width" name[8,13] value[14,18]
      value: Dimension[14,18] name="px" value=10 integer name[16,18] value[14,16]
    declarations[1]: Declaration[19,31] name="margin" name[19,25] value[26,31]
      value: Dimension[26,31] name="em" value=1.5 name[29,31] value[26,29]
    declarations[2]: Declaration[32,41] name="z-index" name[32,39] value[40,41]
      value: Number[40,41] value=2 integer value[40,41]
    declarations[3]: Declaration[42,52] name="color" name[42,47] value[48,52]
      value: Hash[48,52] value="123" name[49,52]
```

## prints {"mode":"beautify"}: code

```
#a,
a[b] {
  width: 10px;
  margin: 1.5em;
  z-index: 2;
  color: #123;
}

```

## prints {"mode":"minify"}: code

```
#a,a[b]{z-index:2;color:#123;width:10px;margin:1.5em}
```

## prints {"mode":"copy"}: code

```
#a,a[b]{width:10px;margin:1.5em;z-index:2;color:#123}
```
