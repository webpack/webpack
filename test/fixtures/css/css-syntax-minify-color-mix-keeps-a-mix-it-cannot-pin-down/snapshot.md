## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] whitespace[26,27] ident[27,30] comma[30,31] whitespace[31,32] ident[32,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="color" name[2,7] value[8,45]
      value: Function[8,45] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Whitespace[26,27] value=" "
        value[5]: Ident[27,30] value="red"
        value[6]: Comma[30,31] value=","
        value[7]: Whitespace[31,32] value=" "
        value[8]: Ident[32,44] value="currentcolor"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red, currentcolor);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,red,currentcolor)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb, red, currentcolor)}
```
