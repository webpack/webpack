## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] ident[13,27] whitespace[27,28] dimension[28,30|28,29|29,30]integer whitespace[30,31] ident[31,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[1,39]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,38] name="transition" name[2,12] value[13,38]
      value[0]: Ident[13,27] value="allow-discrete"
      value[1]: Whitespace[27,28] value=" "
      value[2]: Dimension[28,30] name="s" value=2 integer name[29,30] value[28,29]
      value[3]: Whitespace[30,31] value=" "
      value[4]: Ident[31,38] value="opacity"
```

## prints {"mode":"beautify"}: code

```
a {
  transition: allow-discrete 2s opacity;
}

```

## prints {"mode":"minify"}: code

```
a{transition:opacity 2s allow-discrete}
```

## prints {"mode":"copy"}: code

```
a{transition:allow-discrete 2s opacity}
```
