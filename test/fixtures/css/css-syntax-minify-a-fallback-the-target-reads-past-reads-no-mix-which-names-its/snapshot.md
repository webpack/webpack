## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] ident[8,11] semicolon[11,12] ident[12,17] colon[17,18] function[18,28|18,27] ident[28,30] whitespace[30,31] ident[31,36] comma[36,37] ident[37,40] comma[40,41] ident[41,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,11] name="color" name[2,7] value[8,11]
      value: Ident[8,11] value="red"
    declarations[1]: Declaration[12,46] name="color" name[12,17] value[18,46]
      value: Function[18,46] name="color-mix" name[18,27]
        value[0]: Ident[28,30] value="in"
        value[1]: Whitespace[30,31] value=" "
        value[2]: Ident[31,36] value="oklch"
        value[3]: Comma[36,37] value=","
        value[4]: Ident[37,40] value="red"
        value[5]: Comma[40,41] value=","
        value[6]: Ident[41,45] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  color: red;
  color: color-mix(in oklch, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{color:red;color:color-mix(in oklch,red,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{color:red;color:color-mix(in oklch,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{color:red;color:color-mix(in oklch,red,blue)}
```
