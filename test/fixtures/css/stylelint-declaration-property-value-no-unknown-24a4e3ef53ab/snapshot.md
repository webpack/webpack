## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,9] colon[9,10] whitespace[10,11] function[11,15|11,14] hash[15,22|16,22]# comma[22,23] whitespace[23,24] percentage[24,27|24,26]integer comma[27,28] whitespace[28,29] percentage[29,32|29,31]integer right-parenthesis[32,33] semicolon[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[2,36]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,33] name="color" name[4,9] value[11,33]
      value: Function[11,33] name="hsl" name[11,14]
        value[0]: Hash[15,22] value="ff611d" id name[16,22]
        value[1]: Comma[22,23] value=","
        value[2]: Whitespace[23,24] value=" "
        value[3]: Percentage[24,27] value=50 integer value[24,26]
        value[4]: Comma[27,28] value=","
        value[5]: Whitespace[28,29] value=" "
        value[6]: Percentage[29,32] value=50 integer value[29,31]
```

## prints {"mode":"beautify"}: code

```
a {
  color: hsl(#ff611d, 50%, 50%);
}

```

## prints {"mode":"minify"}: code

```
a{color:hsl(#ff611d,50%,50%)}
```

## prints {"mode":"copy"}: code

```
a { color: hsl(#ff611d, 50%, 50%); }
```
