## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,11] colon[11,12] whitespace[12,13] number[13,14]integer whitespace[14,15] comment[15,34|17,32|15,17]/* whitespace[34,35] number[35,36]integer semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[0,39] block[2,39]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[4,36] name="padding" name[4,11] value[13,36]
      value[0]: Number[13,14] value=0 integer value[13,14]
      value[1]: Whitespace[14,15] value=" "
      value[2]: Whitespace[34,35] value=" "
      value[3]: Number[35,36] value=0 integer value[35,36]
```

## prints {"mode":"beautify"}: code

```
a {
  padding: 0 /* calc(1px+2px) */ 0;
}

```

## prints {"mode":"minify"}: code

```
a{padding:0}
```

## prints {"mode":"copy"}: code

```
a { padding: 0 /* calc(1px+2px) */ 0; }
```
