## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] percentage[11,14|11,13]integer right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[1,15]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,14] name="flex" name[2,6] value[7,14]
      value[0]: Number[7,8] value=2 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=1 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Percentage[11,14] value=50 integer value[11,13]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 2 1 50%;
}

```

## prints {"mode":"minify"}: code

```
a{flex:2 50%}
```

## prints {"mode":"copy"}: code

```
a{flex:2 1 50%}
```
