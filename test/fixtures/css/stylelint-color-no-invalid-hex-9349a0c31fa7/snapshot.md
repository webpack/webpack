## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,19|16,19] comma[19,20] whitespace[20,21] hash[21,28|22,28]# comma[28,29] whitespace[29,30] hash[30,37|31,37]# semicolon[37,38] whitespace[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,37] name="something" name[4,13] value[15,37]
      value[0]: Hash[15,19] value="000" name[16,19]
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Hash[21,28] value="fff1az" id name[22,28]
      value[4]: Comma[28,29] value=","
      value[5]: Whitespace[29,30] value=" "
      value[6]: Hash[30,37] value="ababab" id name[31,37]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #000, #fff1az, #ababab;
}

```

## prints {"mode":"minify"}: code

```
a{something:#000,#fff1az,#ababab}
```

## prints {"mode":"copy"}: code

```
a { something: #000, #fff1az, #ababab; }
```
