## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,22|16,22]# comma[22,23] whitespace[23,24] hash[24,31|25,31]# comma[31,32] whitespace[32,33] hash[33,38|34,38] semicolon[38,39] whitespace[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,38] name="something" name[4,13] value[15,38]
      value[0]: Hash[15,22] value="ffffff" id name[16,22]
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Hash[24,31] value="aabbaa" id name[25,31]
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: Hash[33,38] value="0fAa" name[34,38]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #ffffff, #aabbaa, #0faa;
}

```

## prints {"mode":"minify"}: code

```
a{something:#fff,#aba,#0faa}
```

## prints {"mode":"copy"}: code

```
a { something: #ffffff, #aabbaa, #0fAa; }
```
