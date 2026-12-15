## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,14] colon[14,15] whitespace[15,16] function[16,32|16,31] dimension[32,38|32,35|35,38]integer comma[38,39] whitespace[39,40] ident[40,43] comma[43,44] whitespace[44,45] ident[45,49] right-parenthesis[49,50] semicolon[50,51] whitespace[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[0,53]
  rules: QualifiedRule[0,53] block[2,53]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,50] name="background" name[4,14] value[16,50]
      value: Function[16,50] name="linear-gradient" name[16,31]
        value[0]: Dimension[32,38] name="deg" value=180 integer name[35,38] value[32,35]
        value[1]: Comma[38,39] value=","
        value[2]: Whitespace[39,40] value=" "
        value[3]: Ident[40,43] value="red"
        value[4]: Comma[43,44] value=","
        value[5]: Whitespace[44,45] value=" "
        value[6]: Ident[45,49] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(180deg, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red,blue)}
```

## prints {"mode":"copy"}: code

```
a { background: linear-gradient(180deg, red, blue); }
```
