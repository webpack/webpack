## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] whitespace[2,5] delim[5,6] ident[6,10] colon[10,11] number[11,12]integer whitespace[12,15] semicolon[15,16] ident[16,21] colon[21,22] ident[22,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[16,25] name="color" name[16,21] value[22,25]
      value: Ident[22,25] value="red"
```

## parses: errors

```
warning[15,16]:missing-qualified-rule-block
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
a{   *zoom:1   ;color:red}
```
