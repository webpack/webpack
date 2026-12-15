## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,25] colon[25,26] whitespace[26,27] dimension[27,30|27,28|28,30]integer whitespace[30,32] dimension[32,35|32,33|33,35]integer whitespace[35,36] dimension[36,39|36,37|37,39]integer whitespace[39,40] right-curly-bracket[40,41] semicolon[41,42] end=42
```

## parses: tree

```
Stylesheet[0,42]
  rules: QualifiedRule[0,41] block[2,41]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,40] name="grid-template-colUMns" name[4,25] value[27,39]
      value[0]: Dimension[27,30] name="px" value=0 integer name[28,30] value[27,28]
      value[1]: Whitespace[30,32] value="  "
      value[2]: Dimension[32,35] name="fr" value=0 integer name[33,35] value[32,33]
      value[3]: Whitespace[35,36] value=" "
      value[4]: Dimension[36,39] name="fr" value=1 integer name[37,39] value[36,37]
```

## parses: errors

```
error[42,42]:eof-in-qualified-rule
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
a { grid-template-colUMns: 0px  0fr 1fr };
```
