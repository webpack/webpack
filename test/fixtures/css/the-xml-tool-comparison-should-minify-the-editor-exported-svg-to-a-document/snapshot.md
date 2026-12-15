## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,19] colon[19,20] ident[20,23] whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,27]integer whitespace[27,28] number[28,31]integer whitespace[31,32] number[32,35]integer semicolon[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: QualifiedRule[0,37] block[1,37]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="enable-background" name[2,19] value[20,35]
      value[0]: Ident[20,23] value="new"
      value[1]: Whitespace[23,24] value=" "
      value[2]: Number[24,25] value=0 integer value[24,25]
      value[3]: Whitespace[25,26] value=" "
      value[4]: Number[26,27] value=0 integer value[26,27]
      value[5]: Whitespace[27,28] value=" "
      value[6]: Number[28,31] value=200 integer value[28,31]
      value[7]: Whitespace[31,32] value=" "
      value[8]: Number[32,35] value=120 integer value[32,35]
```

## prints {"mode":"beautify"}: code

```
a {
  enable-background: new 0 0 200 120;
}

```

## prints {"mode":"minify"}: code

```
a{enable-background:new 0 0 200 120}
```

## prints {"mode":"copy"}: code

```
a{enable-background:new 0 0 200 120;}
```
