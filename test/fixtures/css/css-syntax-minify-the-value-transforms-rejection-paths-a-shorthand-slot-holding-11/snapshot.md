## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,14] colon[14,15] url[15,25|19,24] whitespace[25,26] percentage[26,29|26,28]integer whitespace[29,30] ident[30,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: QualifiedRule[0,38] block[1,38]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,37] name="border-image" name[2,14] value[15,37]
      value[0]: Url[15,25] value="a.png" value[19,24]
      value[1]: Whitespace[25,26] value=" "
      value[2]: Percentage[26,29] value=30 integer value[26,28]
      value[3]: Whitespace[29,30] value=" "
      value[4]: Ident[30,37] value="stretch"
```

## prints {"mode":"beautify"}: code

```
a {
  border-image: url(a.png) 30% stretch;
}

```

## prints {"mode":"minify"}: code

```
a{border-image:url(a.png)30%}
```

## prints {"mode":"copy"}: code

```
a{border-image:url(a.png) 30% stretch}
```
