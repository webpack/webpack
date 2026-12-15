## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="flex" name[2,6] value[7,10]
      value[0]: Number[7,8] value=0 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=0 integer value[9,10]
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 0 0;
}

```

## prints {"mode":"minify"}: code

```
a{flex:0 0}
```

## prints {"mode":"copy"}: code

```
a{flex:0 0}
```
