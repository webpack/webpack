## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,7] left-curly-bracket[7,8] whitespace[8,10] ident[10,11] whitespace[11,13] colon[13,14] whitespace[14,16] ident[16,17] whitespace[17,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: AtRule[0,20] name="test" name[1,5] block[7,20]
    prelude: Whitespace[5,7] value="  "
    declarations: Declaration[10,19] name="p" name[10,11] value[16,17]
      value: Ident[16,17] value="v"
```

## prints {"mode":"beautify"}: code

```
@test {
  p: v;
}

```

## prints {"mode":"minify"}: code

```
@test{p:v}
```

## prints {"mode":"copy"}: code

```
@test  {  p  :  v  }
```
