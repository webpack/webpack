## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,16] colon[16,17] whitespace[17,18] hash[18,22|19,22]# whitespace[22,23] hash[23,27|24,27]# whitespace[27,28] hash[28,32|29,32]# whitespace[32,33] hash[33,37|34,37]# semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="border-color" name[4,16] value[18,37]
      value[0]: Hash[18,22] value="fff" id name[19,22]
      value[1]: Whitespace[22,23] value=" "
      value[2]: Hash[23,27] value="fff" id name[24,27]
      value[3]: Whitespace[27,28] value=" "
      value[4]: Hash[28,32] value="fff" id name[29,32]
      value[5]: Whitespace[32,33] value=" "
      value[6]: Hash[33,37] value="fff" id name[34,37]
```

## prints {"mode":"beautify"}: code

```
a {
  border-color: #fff #fff #fff #fff;
}

```

## prints {"mode":"minify"}: code

```
a{border-color:#fff}
```

## prints {"mode":"copy"}: code

```
a { border-color: #fff #fff #fff #fff; }
```
