## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] ident[27,30] comma[30,31] ident[31,35] right-parenthesis[35,36] right-curly-bracket[36,37] end=37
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
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Ident[27,30] value="red"
        value[5]: Comma[30,31] value=","
        value[6]: Ident[31,35] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{color:#ba00c2;color:color-mix(in oklch,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,red,blue)}
```
