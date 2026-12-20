## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] hash[14,18|15,18] comma[18,19] hash[19,23|20,23]# comma[23,24] hash[24,32|25,32] semicolon[32,33] whitespace[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[2,35]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,32] name="something" name[4,13] value[14,32]
      value[0]: Hash[14,18] value="000" name[15,18]
      value[1]: Comma[18,19] value=","
      value[2]: Hash[19,23] value="fff" id name[20,23]
      value[3]: Comma[23,24] value=","
      value[4]: Hash[24,32] value="12345aa" name[25,32]
```

## prints {"mode":"beautify"}: code

```
a {
  something: #000, #fff, #12345aa;
}

```

## prints {"mode":"minify"}: code

```
a{something:#000,#fff,#12345aa}
```

## prints {"mode":"copy"}: code

```
a { something:#000,#fff,#12345aa; }
```
