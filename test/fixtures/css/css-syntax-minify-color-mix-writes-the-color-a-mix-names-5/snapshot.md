## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] comma[24,25] whitespace[25,26] hash[26,33|27,33] comma[33,34] whitespace[34,35] hash[35,42|36,42]# whitespace[42,43] percentage[43,46|43,45]integer right-parenthesis[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[1,48]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,47] name="color" name[2,7] value[8,47]
      value: Function[8,47] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,24] value="xyz"
        value[3]: Comma[24,25] value=","
        value[4]: Whitespace[25,26] value=" "
        value[5]: Hash[26,33] value="101010" name[27,33]
        value[6]: Comma[33,34] value=","
        value[7]: Whitespace[34,35] value=" "
        value[8]: Hash[35,42] value="f0f0f0" id name[36,42]
        value[9]: Whitespace[42,43] value=" "
        value[10]: Percentage[43,46] value=30 integer value[43,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in xyz, #101010, #f0f0f0 30%);
}

```

## prints {"mode":"minify"}: code

```
a{color:#8d8d8d}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in xyz, #101010, #f0f0f0 30%)}
```
