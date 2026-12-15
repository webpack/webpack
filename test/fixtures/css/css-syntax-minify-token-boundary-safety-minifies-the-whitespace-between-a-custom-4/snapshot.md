## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] whitespace[6,7] comma[7,8] whitespace[8,9] ident[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--x" name[2,5] value[7,10]
      value[0]: Comma[7,8] value=","
      value[1]: Whitespace[8,9] value=" "
      value[2]: Ident[9,10] value="a"
```

## prints {"mode":"beautify"}: code

```
a {
  --x: , a;
}

```

## prints {"mode":"minify"}: code

```
a{--x:,a}
```

## prints {"mode":"copy"}: code

```
a{--x: , a}
```
