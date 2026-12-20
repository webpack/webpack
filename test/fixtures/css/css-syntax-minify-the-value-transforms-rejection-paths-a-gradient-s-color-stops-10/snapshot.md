## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,35|33,34]integer comma[35,36] percentage[36,39|36,38]integer comma[39,40] ident[40,44] right-parenthesis[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,45] name="background" name[2,12] value[13,45]
      value: Function[13,45] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,35] value=0 integer value[33,34]
        value[3]: Comma[35,36] value=","
        value[4]: Percentage[36,39] value=30 integer value[36,38]
        value[5]: Comma[39,40] value=","
        value[6]: Ident[40,44] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 0%, 30%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0%,30%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 0%,30%,blue)}
```
