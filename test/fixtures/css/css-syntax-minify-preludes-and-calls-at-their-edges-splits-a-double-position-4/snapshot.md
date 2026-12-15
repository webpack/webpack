## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,31] whitespace[31,32] ident[32,38] comma[38,39] ident[39,42] whitespace[42,43] number[43,44]integer whitespace[44,45] percentage[45,48|45,47]integer comma[48,49] ident[49,53] right-parenthesis[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[1,55]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,54] name="background" name[2,12] value[13,54]
      value: Function[13,54] name="linear-gradient" name[13,28]
        value[0]: Ident[29,31] value="to"
        value[1]: Whitespace[31,32] value=" "
        value[2]: Ident[32,38] value="bottom"
        value[3]: Comma[38,39] value=","
        value[4]: Ident[39,42] value="red"
        value[5]: Whitespace[42,43] value=" "
        value[6]: Number[43,44] value=0 integer value[43,44]
        value[7]: Whitespace[44,45] value=" "
        value[8]: Percentage[45,48] value=10 integer value[45,47]
        value[9]: Comma[48,49] value=","
        value[10]: Ident[49,53] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(to bottom, red 0 10%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0 10%,blue)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 40"]}}: code

```
a{background:linear-gradient(red 0,red 10%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(to bottom,red 0 10%,blue)}
```
