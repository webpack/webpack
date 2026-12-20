## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,28|13,27] ident[28,32] whitespace[32,33] dimension[33,37|33,34|34,37]integer comma[37,38] ident[38,43] comma[43,44] ident[44,49] right-parenthesis[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: QualifiedRule[0,51] block[1,51]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,50] name="background" name[2,12] value[13,50]
      value: Function[13,50] name="conic-gradient" name[13,27]
        value[0]: Ident[28,32] value="from"
        value[1]: Whitespace[32,33] value=" "
        value[2]: Dimension[33,37] name="deg" value=0 integer name[34,37] value[33,34]
        value[3]: Comma[37,38] value=","
        value[4]: Ident[38,43] value="Black"
        value[5]: Comma[43,44] value=","
        value[6]: Ident[44,49] value="white"
```

## prints {"mode":"beautify"}: code

```
a {
  background: conic-gradient(from 0deg, black, white);
}

```

## prints {"mode":"minify"}: code

```
a{background:conic-gradient(from 0deg,#000,#fff)}
```

## prints {"mode":"copy"}: code

```
a{background:conic-gradient(from 0deg,Black,white)}
```
