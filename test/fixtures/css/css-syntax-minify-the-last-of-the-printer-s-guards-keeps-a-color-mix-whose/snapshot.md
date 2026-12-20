## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] hash[26,30|27,30] whitespace[30,31] comma[31,32] ident[32,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,36] name="color" name[2,7] value[8,36]
      value: Function[8,36] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Hash[26,30] value="123" name[27,30]
        value[5]: Whitespace[30,31] value=" "
        value[6]: Comma[31,32] value=","
        value[7]: Ident[32,35] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, #123, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,#123,red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{color:color-mix(in srgb,#123,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,#123 ,red)}
```
