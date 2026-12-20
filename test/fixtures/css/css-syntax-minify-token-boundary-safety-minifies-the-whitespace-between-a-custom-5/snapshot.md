## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,5] colon[5,6] ident[6,7] whitespace[7,8] comma[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[1,11]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,10] name="--x" name[2,5] value[6,9]
      value[0]: Ident[6,7] value="a"
      value[1]: Whitespace[7,8] value=" "
      value[2]: Comma[8,9] value=","
```

## prints {"mode":"beautify"}: code

```
a {
  --x: a ,;
}

```

## prints {"mode":"minify"}: code

```
a{--x:a,}
```

## prints {"mode":"copy"}: code

```
a{--x:a , }
```
