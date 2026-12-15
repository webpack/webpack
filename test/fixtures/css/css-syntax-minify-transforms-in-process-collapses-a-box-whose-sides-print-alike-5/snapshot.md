## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] percentage[9,11|9,10]integer whitespace[11,12] dimension[12,15|12,13|13,15]integer whitespace[15,16] percentage[16,18|16,17]integer right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="margin" name[2,8] value[9,18]
      value[0]: Percentage[9,11] value=0 integer value[9,10]
      value[1]: Whitespace[11,12] value=" "
      value[2]: Dimension[12,15] name="px" value=1 integer name[13,15] value[12,13]
      value[3]: Whitespace[15,16] value=" "
      value[4]: Percentage[16,18] value=0 integer value[16,17]
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0% 1px 0%;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0%1px}
```

## prints {"mode":"copy"}: code

```
a{margin:0% 1px 0%}
```
