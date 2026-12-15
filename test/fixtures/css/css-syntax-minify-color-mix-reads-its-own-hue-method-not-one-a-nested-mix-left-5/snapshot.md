## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,18|8,17] ident[18,20] whitespace[20,21] ident[21,25] comma[25,26] ident[26,37] comma[37,38] hash[38,45|39,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="color" name[2,7] value[8,46]
      value: Function[8,46] name="color-mix" name[8,17]
        value[0]: Ident[18,20] value="in"
        value[1]: Whitespace[20,21] value=" "
        value[2]: Ident[21,25] value="srgb"
        value[3]: Comma[25,26] value=","
        value[4]: Ident[26,37] value="transparent"
        value[5]: Comma[37,38] value=","
        value[6]: Hash[38,45] value="102030" name[39,45]
```

## prints {"mode":"beautify"}: code

```
a {
  color: color-mix(in srgb, transparent, #102030);
}

```

## prints {"mode":"minify"}: code

```
a{color:#10203080}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]}}: code

```
a{color:rgba(16,32,48,.5)}
```

## prints {"mode":"copy"}: code

```
a{color:color-mix(in srgb,transparent,#102030)}
```
