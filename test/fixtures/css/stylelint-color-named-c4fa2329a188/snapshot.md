## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] hash[16,20|17,20] comma[20,21] whitespace[21,22] ident[22,25] comma[25,26] whitespace[26,27] hash[27,31|28,31]# semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="background" name[4,14] value[16,31]
      value[0]: Hash[16,20] value="00c" name[17,20]
      value[1]: Comma[20,21] value=","
      value[2]: Whitespace[21,22] value=" "
      value[3]: Ident[22,25] value="red"
      value[4]: Comma[25,26] value=","
      value[5]: Whitespace[26,27] value=" "
      value[6]: Hash[27,31] value="fff" id name[28,31]
```

## prints {"mode":"beautify"}: code

```
a {
  background: #00c, red, #fff;
}

```

## prints {"mode":"minify"}: code

```
a{background:#00c,red,#fff}
```

## prints {"mode":"copy"}: code

```
a { background: #00c, red, #fff; }
```
