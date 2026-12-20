## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,13] colon[13,14] ident[14,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] dimension[31,34|31,32|32,34]integer right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: QualifiedRule[0,35] block[1,35]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,34] name="text-shadow" name[2,13] value[14,34]
      value[0]: Ident[14,26] value="CurrentColor"
      value[1]: Whitespace[26,27] value=" "
      value[2]: Dimension[27,30] name="px" value=1 integer name[28,30] value[27,28]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Dimension[31,34] name="px" value=1 integer name[32,34] value[31,32]
```

## prints {"mode":"beautify"}: code

```
a {
  text-shadow: CurrentColor 1px 1px;
}

```

## prints {"mode":"minify"}: code

```
a{text-shadow:1px 1px}
```

## prints {"mode":"copy"}: code

```
a{text-shadow:CurrentColor 1px 1px}
```
