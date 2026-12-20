## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,37|13,36] dimension[37,43|37,40|40,43]integer comma[43,44] ident[44,47] comma[47,48] ident[48,52] right-parenthesis[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: QualifiedRule[0,54] block[1,54]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,53] name="background" name[2,12] value[13,53]
      value: Function[13,53] name="-webkit-linear-gradient" name[13,36]
        value[0]: Dimension[37,43] name="deg" value=180 integer name[40,43] value[37,40]
        value[1]: Comma[43,44] value=","
        value[2]: Ident[44,47] value="red"
        value[3]: Comma[47,48] value=","
        value[4]: Ident[48,52] value="blue"
```

## prints {"mode":"beautify"}: code

```
a {
  background: -webkit-linear-gradient(180deg, red, blue);
}

```

## prints {"mode":"minify"}: code

```
a{background:-webkit-linear-gradient(180deg,red,blue)}
```

## prints {"mode":"copy"}: code

```
a{background:-webkit-linear-gradient(180deg,red,blue)}
```
