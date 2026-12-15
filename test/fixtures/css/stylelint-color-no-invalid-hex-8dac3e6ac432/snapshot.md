## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,18|16,18] comma[18,19] whitespace[19,20] hash[20,24|21,24]# comma[24,25] whitespace[25,26] hash[26,33|27,33]# semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="something" name[4,13] value[15,33]
      value[0]: Hash[15,18] value="00" name[16,18]
      value[1]: Comma[18,19] value=","
      value[2]: Whitespace[19,20] value=" "
      value[3]: Hash[20,24] value="fff" id name[21,24]
      value[4]: Comma[24,25] value=","
      value[5]: Whitespace[25,26] value=" "
      value[6]: Hash[26,33] value="ababab" id name[27,33]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #00, #fff, #ababab;
}

```

## prints {"mode":"minify"}: code

```
a{something:#00,#fff,#ababab}
```

## prints {"mode":"copy"}: code

```
a { something: #00, #fff, #ababab; }
```
