## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] whitespace[26,27] ident[27,30] comma[30,31] whitespace[31,32] function[32,36|32,35] ident[36,39] right-parenthesis[39,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="color" name[2,7] value[8,41]
      value: Function[8,41] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Whitespace[26,27] value=" "
        value[5]: Ident[27,30] value="red"
        value[6]: Comma[30,31] value=","
        value[7]: Whitespace[31,32] value=" "
        value[8]: Function[32,40] name="var" name[32,35]
          value: Ident[36,39] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, red, var(--x));
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,red,var(--x))}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb, red, var(--x))}
```
