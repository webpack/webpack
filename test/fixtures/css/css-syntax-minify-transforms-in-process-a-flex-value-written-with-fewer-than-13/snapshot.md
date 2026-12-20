## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,6] colon[6,7] number[7,8]integer whitespace[8,9] number[9,10]integer whitespace[10,11] ident[11,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[1,16]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,15] name="flex" name[2,6] value[7,15]
      value[0]: Number[7,8] value=1 integer value[7,8]
      value[1]: Whitespace[8,9] value=" "
      value[2]: Number[9,10] value=0 integer value[9,10]
      value[3]: Whitespace[10,11] value=" "
      value[4]: Ident[11,15] value="auto"
```

## prints {"mode":"beautify"}: code

```
a {
  flex: 1 0 auto;
}

```

## prints {"mode":"minify"}: code

```
a{flex:1 0 auto}
```

## prints {"mode":"copy"}: code

```
a{flex:1 0 auto}
```
