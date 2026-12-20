## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer comma[34,35] ident[35,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="color" name[2,7] value[8,40]
      value: Function[8,40] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,29] value="red"
        value[5]: Whitespace[29,30] value=" "
        value[6]: Dimension[30,34] name="px" value=10 integer name[32,34] value[30,32]
        value[7]: Comma[34,35] value=","
        value[8]: Ident[35,39] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red 10px, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,red 10px,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,red 10px,blue)}
```
