## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,22|16,22] comma[22,23] whitespace[23,24] hash[24,31|25,31]# comma[31,32] whitespace[32,33] hash[33,40|34,40]# semicolon[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: QualifiedRule[0,43] block[2,43]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="something" name[4,13] value[15,40]
      value[0]: Hash[15,22] value="000000" name[16,22]
      value[1]: Comma[22,23] value=","
      value[2]: Whitespace[23,24] value=" "
      value[3]: Hash[24,31] value="ffffff" id name[25,31]
      value[4]: Comma[31,32] value=","
      value[5]: Whitespace[32,33] value=" "
      value[6]: Hash[33,40] value="ababab" id name[34,40]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #000000, #ffffff, #ababab;
}

```

## prints {"mode":"minify"}: code

```
a{something:#000,#fff,#ababab}
```

## prints {"mode":"copy"}: code

```
a { something: #000000, #ffffff, #ababab; }
```
