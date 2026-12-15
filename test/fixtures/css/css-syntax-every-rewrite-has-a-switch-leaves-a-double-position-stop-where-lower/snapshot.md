## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,36|33,35]integer whitespace[36,37] percentage[37,40|37,39]integer comma[40,41] ident[41,45] right-parenthesis[45,46] right-curly-bracket[46,47] end=47
```

## parses: tree

```
Stylesheet[0,47]
  rules: QualifiedRule[0,47] block[1,47]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,46] name="background" name[2,12] value[13,46]
      value: Function[13,46] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,36] value=10 integer value[33,35]
        value[3]: Whitespace[36,37] value=" "
        value[4]: Percentage[37,40] value=20 integer value[37,39]
        value[5]: Comma[40,41] value=","
        value[6]: Ident[41,45] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 10% 20%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 10% 20%,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50"]},"transforms":{"lowerUnsupported":false}}: code

```
a{background:linear-gradient(red 10% 20%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 10% 20%,blue)}
```
