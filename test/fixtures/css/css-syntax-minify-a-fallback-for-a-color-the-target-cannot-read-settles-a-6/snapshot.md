## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,16] whitespace[16,17] function[17,27|17,26] ident[27,29] whitespace[29,30] ident[30,35] comma[35,36] ident[36,39] comma[39,40] ident[40,44] right-parenthesis[44,45] whitespace[45,46] ident[46,47] whitespace[47,48] ident[48,49] whitespace[49,50] ident[50,51] right-parenthesis[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[1,53]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,52] name="color" name[2,7] value[8,52]
      value: Function[8,52] name="rgb" name[8,11]
        value[0]: Ident[12,16] value="from"
        value[1]: Whitespace[16,17] value=" "
        value[2]: Function[17,45] name="color-mix" name[17,26]
          value[0]: Ident[27,29] value="in"
          value[1]: Whitespace[29,30] value=" "
          value[2]: Ident[30,35] value="oklch"
          value[3]: Comma[35,36] value=","
          value[4]: Ident[36,39] value="red"
          value[5]: Comma[39,40] value=","
          value[6]: Ident[40,44] value="blue"
        value[3]: Whitespace[45,46] value=" "
        value[4]: Ident[46,47] value="r"
        value[5]: Whitespace[47,48] value=" "
        value[6]: Ident[48,49] value="g"
        value[7]: Whitespace[49,50] value=" "
        value[8]: Ident[50,51] value="b"
```

## prints {"mode":"beautify"}: code

```
a {
  color: rgb(from color-mix(in oklch, red, blue) r g b);
}

```

## prints {"mode":"minify"}: code

```
a{color:rgb(from color-mix(in oklch,red,blue) r g b)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 100","firefox 100","safari 15.4"]}}: code

```
a{color:#ba00c2;color:rgb(from color-mix(in oklch,red,blue) r g b)}
```

## prints {"mode":"copy"}: code

```
a{color:rgb(from color-mix(in oklch,red,blue) r g b)}
```
