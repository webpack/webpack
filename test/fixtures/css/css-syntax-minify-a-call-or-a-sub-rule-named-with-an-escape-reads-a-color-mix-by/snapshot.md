## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,20|8,19] ident[20,22] whitespace[22,23] ident[23,27] comma[27,28] hash[28,35|29,35]# whitespace[35,36] percentage[36,39|36,38]integer comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="color" name[2,7] value[8,45]
      value: Function[8,45] name="color-mix" name[8,19]
        value[0]: Ident[20,22] value="in"
        value[1]: Whitespace[22,23] value=" "
        value[2]: Ident[23,27] value="srgb"
        value[3]: Comma[27,28] value=","
        value[4]: Hash[28,35] value="ff0000" id name[29,35]
        value[5]: Whitespace[35,36] value=" "
        value[6]: Percentage[36,39] value=50 integer value[36,38]
        value[7]: Comma[39,40] value=","
        value[8]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: \63olor-mix(in srgb, #ff0000 50%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color(srgb .5 0 .5)}
```

## prints {"mode":"copy"}: code

```
a{color:\63olor-mix(in srgb,#ff0000 50%,blue)}
```
