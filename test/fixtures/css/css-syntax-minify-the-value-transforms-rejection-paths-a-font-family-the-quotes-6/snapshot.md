## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] dimension[7,11|7,9|9,11]integer delim[11,12] number[12,13]integer whitespace[13,14] string[14,23|15,22] comma[23,24] ident[24,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[1,30]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,29] name="font" name[2,6] value[7,29]
      value[0]: Dimension[7,11] name="px" value=12 integer name[9,11] value[7,9]
      value[1]: Delim[11,12] value="/"
      value[2]: Number[12,13] value=1 integer value[12,13]
      value[3]: Whitespace[13,14] value=" "
      value[4]: String[14,23] value="Foo Bar" value[15,22]
      value[5]: Comma[23,24] value=","
      value[6]: Ident[24,29] value="serif"
```

## prints {"mode":"beautify"}: code

```
a {
  font:
    12px/1 "Foo Bar",
    serif;
}

```

## prints {"mode":"minify"}: code

```
a{font:12px/1 Foo Bar,serif}
```

## prints {"mode":"copy"}: code

```
a{font:12px/1 "Foo Bar",serif}
```
