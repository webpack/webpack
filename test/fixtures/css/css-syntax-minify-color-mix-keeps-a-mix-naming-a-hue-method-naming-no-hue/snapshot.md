## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,24] whitespace[24,25] ident[25,31] whitespace[31,32] ident[32,35] comma[35,36] ident[36,39] comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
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
        value[2]: Ident[21,24] value="hsl"
        value[3]: Whitespace[24,25] value=" "
        value[4]: Ident[25,31] value="longer"
        value[5]: Whitespace[31,32] value=" "
        value[6]: Ident[32,35] value="arc"
        value[7]: Comma[35,36] value=","
        value[8]: Ident[36,39] value="red"
        value[9]: Comma[39,40] value=","
        value[10]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in hsl longer arc, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in hsl longer arc,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in hsl longer arc,red,blue)}
```
