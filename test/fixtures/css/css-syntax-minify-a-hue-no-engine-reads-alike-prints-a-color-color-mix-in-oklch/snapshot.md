## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] hash[27,34|28,34] comma[34,35] ident[35,38] right-parenthesis[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: QualifiedRule[0,40] block[1,40]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,39] name="color" name[2,7] value[8,39]
      value: Function[8,39] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Hash[27,34] value="7f7f80" name[28,34]
        value[5]: Comma[34,35] value=","
        value[6]: Ident[35,38] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, #7f7f80, red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,#7f7f80,red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,#7f7f80,red)}
```
