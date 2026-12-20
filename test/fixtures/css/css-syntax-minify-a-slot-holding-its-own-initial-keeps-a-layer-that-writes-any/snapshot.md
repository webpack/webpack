## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] percentage[13,16|13,15]integer whitespace[16,17] percentage[17,19|17,18]integer whitespace[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[1,24]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,23] name="background" name[2,12] value[13,23]
      value[0]: Percentage[13,16] value=10 integer value[13,15]
      value[1]: Whitespace[16,17] value=" "
      value[2]: Percentage[17,19] value=0 integer value[17,18]
      value[3]: Whitespace[19,20] value=" "
      value[4]: Ident[20,23] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  background: 10% 0% red;
}

```

## prints {"mode":"minify"}: code

```
a{background:10%0%red}
```

## prints {"mode":"copy"}: code

```
a{background:10% 0% red}
```
