## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,13] colon[13,14] whitespace[14,15] hash[15,19|16,19] comma[19,20] whitespace[20,21] ident[21,24] comma[24,25] whitespace[25,26] ident[26,31] semicolon[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[2,34]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,31] name="something" name[4,13] value[15,31]
      value[0]: Hash[15,19] value="00c" name[16,19]
      value[1]: Comma[19,20] value=","
      value[2]: Whitespace[20,21] value=" "
      value[3]: Ident[21,24] value="red"
      value[4]: Comma[24,25] value=","
      value[5]: Whitespace[25,26] value=" "
      value[6]: Ident[26,31] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  something: #00c, red, white;
}

```

## prints {"mode":"minify"}: code

```
a{something:#00c,red,white}
```

## prints {"mode":"copy"}: code

```
a { something: #00c, red, white; }
```
