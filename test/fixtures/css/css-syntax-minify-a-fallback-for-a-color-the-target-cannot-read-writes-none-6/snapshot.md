## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,26] comma[26,27] function[27,31|27,30] ident[31,34] right-parenthesis[34,35] comma[35,36] ident[36,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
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
        value[2]: Ident[21,26] value="oklch"
        value[3]: Comma[26,27] value=","
        value[4]: Function[27,35] name="var" name[27,30]
          value: Ident[31,34] value="--x"
        value[5]: Comma[35,36] value=","
        value[6]: Ident[36,39] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in oklch, var(--x), red);
}

```

## prints {"mode":"minify"}: code

```
a{color:color-mix(in oklch,var(--x),red)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100"]}}: code

```
a{color:color-mix(in oklch,var(--x),red)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in oklch,var(--x),red)}
```
