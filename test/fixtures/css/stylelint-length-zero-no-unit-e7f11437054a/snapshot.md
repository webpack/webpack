## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,31] dimension[31,34|31,32|32,34]integer whitespace[34,35] dimension[35,38|35,36|36,38]integer whitespace[38,39] right-curly-bracket[39,40] semicolon[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,40] block[2,40]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,39] name="grid-template-columns" name[4,25] value[27,38]
      value[0]: Dimension[27,30] name="px" value=0 integer name[28,30] value[27,28]
      value[1]: Whitespace[30,31] value=" "
      value[2]: Dimension[31,34] name="fr" value=0 integer name[32,34] value[31,32]
      value[3]: Whitespace[34,35] value=" "
      value[4]: Dimension[35,38] name="fr" value=1 integer name[36,38] value[35,36]
```

## parses: errors

```
error[41,41]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
a {
  grid-template-columns: 0px 0fr 1fr;
}

```

## prints {"mode":"minify"}: code

```
a{grid-template-columns:0 0fr 1fr}
```

## prints {"mode":"copy"}: code

```
a { grid-template-columns: 0px 0fr 1fr };
```
