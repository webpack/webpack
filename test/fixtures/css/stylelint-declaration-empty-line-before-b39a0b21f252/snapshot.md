## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] ident[6,9] colon[9,10] whitespace[10,11] dimension[11,15|11,13|13,15]integer semicolon[15,16] whitespace[16,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[2,19]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[6,15] name="top" name[6,9] value[11,15]
      value: Dimension[11,15] name="px" value=15 integer name[13,15] value[11,13]
```

## prints {"mode":"beautify"}: code

```
a {
  top: 15px;
}

```

## prints {"mode":"minify"}: code

```
a{top:15px}
```

## prints {"mode":"copy"}: code

```
"a {\r\n top: 15px;\r\n}"
```
