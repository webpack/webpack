## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] delim[2,3] ident[3,7] colon[7,8] number[8,9]integer semicolon[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[1,20]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[10,19] name="color" name[10,15] value[16,19]
      value: Ident[16,19] value="red"
```

## parses: errors

```
warning[9,10]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  *zoom: 1;
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a{*zoom:1;color:red}
```

## prints {"mode":"copy"}: code

```
a{*zoom:1;color:red}
```
