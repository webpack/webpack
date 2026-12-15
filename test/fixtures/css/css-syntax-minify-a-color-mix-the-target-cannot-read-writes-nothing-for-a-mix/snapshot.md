## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,38] comma[38,39] ident[39,42] right-parenthesis[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: QualifiedRule[0,44] block[1,44]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,43] name="color" name[2,7] value[8,43]
      value: Function[8,43] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,38] value="currentcolor"
        value[5]: Comma[38,39] value=","
        value[6]: Ident[39,42] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, currentcolor, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in srgb,currentcolor,red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 80"]}}: code

```
a{color:color-mix(in srgb,currentcolor,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,currentcolor,red)}
```
