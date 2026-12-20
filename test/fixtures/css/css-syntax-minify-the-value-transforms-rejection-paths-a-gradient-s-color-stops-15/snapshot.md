## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,29|13,28] ident[29,32] whitespace[32,33] percentage[33,35|33,34]integer comma[35,36] ident[36,40] right-parenthesis[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,42] block[1,42]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,41] name="background" name[2,12] value[13,41]
      value: Function[13,41] name="linear-gradient" name[13,28]
        value[0]: Ident[29,32] value="red"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Percentage[33,35] value=0 integer value[33,34]
        value[3]: Comma[35,36] value=","
        value[4]: Ident[36,40] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: linear-gradient(red 0%, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:linear-gradient(red 0%,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:linear-gradient(red 0%,blue)}
```
