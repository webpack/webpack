## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] hash[16,20|17,20] comma[20,21] whitespace[21,22] hash[22,26|23,26]# comma[26,27] whitespace[27,28] hash[28,32|29,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="background" name[4,14] value[16,32]
      value[0]: Hash[16,20] value="000" name[17,20]
      value[1]: Comma[20,21] value=","
      value[2]: Whitespace[21,22] value=" "
      value[3]: Hash[22,26] value="fff" id name[23,26]
      value[4]: Comma[26,27] value=","
      value[5]: Whitespace[27,28] value=" "
      value[6]: Hash[28,32] value="333" name[29,32]
```

## prints {"mode":"beautify"}: code

```
a {
  background: #000, #fff, #333;
}

```

## prints {"mode":"minify"}: code

```
a{background:#000,#fff,#333}
```

## prints {"mode":"copy"}: code

```
a { background: #000, #fff, #333; }
```
