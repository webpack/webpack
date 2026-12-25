## tokenizes: tokens

```
left-curly-bracket[0,1] right-curly-bracket[1,2] left-square-bracket[2,3] ident[3,4] right-square-bracket[4,5] hash[5,7|6,7]# comma[7,8] ident[8,9] left-curly-bracket[9,10] ident[10,11] comma[11,12] left-square-bracket[12,13] ident[13,14] delim[14,15] string[15,17|16,16] right-square-bracket[17,18] whitespace[18,19] delim[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,31] colon[31,32] ident[32,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules[0]: QualifiedRule[0,2] block[0,2]
  rules[1]: QualifiedRule[2,44] block[9,44]
    prelude[0]: SimpleBlock[2,5] value="["
      value: Ident[3,4] value="a"
    prelude[1]: Hash[5,7] value="a" id name[6,7]
    prelude[2]: Comma[7,8] value=","
    prelude[3]: Ident[8,9] value="a"
    rules: QualifiedRule[10,44] block[21,44]
      prelude[0]: Ident[10,11] value="a"
      prelude[1]: Comma[11,12] value=","
      prelude[2]: SimpleBlock[12,18] value="["
        value[0]: Ident[13,14] value="a"
        value[1]: Delim[14,15] value="="
        value[2]: String[15,17] value[16,16]
      prelude[3]: Whitespace[18,19] value=" "
      prelude[4]: Delim[19,20] value="&"
      prelude[5]: Ident[20,21] value="a"
      declarations: Declaration[22,44] name="flex-wrap" name[22,31] value[32,44]
        value: Ident[32,44] value="WRaP-REVERSE"
```

## prints {"mode":"beautify"}: code

```
 {
}
[a]#a,
a {
  a,
  [a=""] &a {
    flex-wrap: wrap-reverse;
  }
}

```

## prints {"mode":"minify"}: code

```
a,[a]#a{a,[a=""] &a{flex-wrap:wrap-reverse}}
```

## prints {"mode":"copy"}: code

```
{}[a]#a,a{a,[a=''] &a{flex-wrap:WRaP-REVERSE
```
