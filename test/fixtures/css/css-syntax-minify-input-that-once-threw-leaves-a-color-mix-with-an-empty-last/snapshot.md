## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] hash[26,30|27,30] comma[30,31] right-parenthesis[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: QualifiedRule[0,33] block[1,33]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,32] name="color" name[2,7] value[8,32]
      value: Function[8,32] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Hash[26,30] value="123" name[27,30]
        value[5]: Comma[30,31] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, #123,);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,#123,)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,#123,)}
```
