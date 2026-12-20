## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] function[29,33|29,32] number[33,39]number whitespace[39,40] percentage[40,45|40,44]number whitespace[45,46] percentage[46,52|46,51]number right-parenthesis[52,53] comma[53,54] ident[54,57] right-parenthesis[57,58] right-curly-bracket[58,59] end=59
```

## parses: tree

```
Stylesheet[0,59]
  rules: QualifiedRule[0,59] block[1,59]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,58] name="background" name[2,12] value[13,58]
      value: Function[13,58] name="linear-gradient" name[13,28]
        value[0]: Function[29,53] name="hsl" name[29,32]
          value[0]: Number[33,39] value=209.32 value[33,39]
          value[1]: Whitespace[39,40] value=" "
          value[2]: Percentage[40,45] value=16.5 value[40,44]
          value[3]: Whitespace[45,46] value=" "
          value[4]: Percentage[46,52] value=53.41 value[46,51]
        value[1]: Comma[53,54] value=","
        value[2]: Ident[54,57] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(hsl(209.32 16.5% 53.41%), red);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(hsl(209.32 16.5% 53.41%),red)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(hsl(209.32 16.5% 53.41%),red)}
```
