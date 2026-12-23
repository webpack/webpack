## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,8] colon[8,9] number[9,10]integer whitespace[10,11] number[11,12]integer whitespace[12,13] number[13,14]integer dimension[14,19|14,17|17,19]integer semicolon[19,20] ident[20,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,40] colon[40,41] ident[41,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: QualifiedRule[0,46] block[1,46]
    prelude: Ident[0,1] value="a"
    declarations[0]: Declaration[2,19] name="margin" name[2,8] value[9,19]
      value[0]: Number[9,10] value=0 integer value[9,10]
      value[1]: Whitespace[10,11] value=" "
      value[2]: Number[11,12] value=0 integer value[11,12]
      value[3]: Whitespace[12,13] value=" "
      value[4]: Number[13,14] value=0 integer value[13,14]
      value[5]: Dimension[14,19] name="px" value=-15 integer name[17,19] value[14,17]
    declarations[1]: Declaration[20,29] name="padding" name[20,27] value[28,29]
      value: Number[28,29] value=0 integer value[28,29]
    declarations[2]: Declaration[30,45] name="list-style" name[30,40] value[41,45]
      value: Ident[41,45] value="none"
```

## prints {"mode":"beautify"}: code

```
a {
  margin: 0 0 0 -15px;
  padding: 0;
  list-style: none;
}

```

## prints {"mode":"minify"}: code

```
a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 130","firefox 130","safari 18"]}}: code

```
a{margin:0 0 0-15px;padding:0;list-style:none}
```

## prints {"mode":"copy"}: code

```
a{margin:0 0 0-15px;padding:0;list-style:none}
```
