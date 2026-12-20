## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,39|13,38] dimension[39,43|39,40|40,43]integer comma[43,44] ident[44,49] comma[49,50] ident[50,61] right-parenthesis[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: QualifiedRule[0,63] block[1,63]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,62] name="background" name[2,12] value[13,62]
      value: Function[13,62] name="repeating-linear-gradient" name[13,38]
        value[0]: Dimension[39,43] name="deg" value=0 integer name[40,43] value[39,40]
        value[1]: Comma[43,44] value=","
        value[2]: Ident[44,49] value="white"
        value[3]: Comma[49,50] value=","
        value[4]: Ident[50,61] value="transparent"
```

## prints {"mode":"beautify"}: code

```
a {
  background: repeating-linear-gradient(0deg, white, transparent);
}

```

## prints {"mode":"minify"}: code

```
a{background:repeating-linear-gradient(#0000,#fff)}
```

## prints {"mode":"copy"}: code

```
a{background:repeating-linear-gradient(0deg,white,transparent)}
```
