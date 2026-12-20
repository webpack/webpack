## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,19|16,19]# comma[19,20] whitespace[20,21] hash[21,25|22,25]# comma[25,26] whitespace[26,27] hash[27,36|28,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="something" name[4,13] value[15,36]
      value[0]: Hash[15,19] value="fff" id name[16,19]
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Hash[21,25] value="aba" id name[22,25]
      value[4]: Comma[25,26] value=","
      value[5]: Whitespace[26,27] value=" "
      value[6]: Hash[27,36] value="00ffAAaa" name[28,36]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #fff, #aba, #00ffaaaa;
}

```

## prints {"mode":"minify"}: code

```
a{something:#fff,#aba,#0faa}
```

## prints {"mode":"copy"}: code

```
a { something: #fff, #aba, #00ffAAaa; }
```
