## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,19|16,19] comma[19,20] whitespace[20,21] hash[21,25|22,25]# comma[25,26] whitespace[26,27] hash[27,34|28,34]# semicolon[34,35] whitespace[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[2,37]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,34] name="something" name[4,13] value[15,34]
      value[0]: Hash[15,19] value="000" name[16,19]
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Hash[21,25] value="fff" id name[22,25]
      value[4]: Comma[25,26] value=","
      value[5]: Whitespace[26,27] value=" "
      value[6]: Hash[27,34] value="ababab" id name[28,34]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #000, #fff, #ababab;
}

```

## prints {"mode":"minify"}: code

```
a{something:#000,#fff,#ababab}
```

## prints {"mode":"copy"}: code

```
a { something: #000, #fff, #ababab; }
```
