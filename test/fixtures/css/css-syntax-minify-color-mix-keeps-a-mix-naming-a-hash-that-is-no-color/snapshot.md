## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] hash[26,30|27,30]# comma[30,31] ident[31,34] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="color" name[2,7] value[8,35]
      value: Function[8,35] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Hash[26,30] value="zzz" id name[27,30]
        value[5]: Comma[30,31] value=","
        value[6]: Ident[31,34] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, #zzz, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,#zzz,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,#zzz,red)}
```
