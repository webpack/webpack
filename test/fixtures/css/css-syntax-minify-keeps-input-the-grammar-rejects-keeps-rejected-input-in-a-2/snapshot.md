## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] left-curly-bracket[8,9] left-curly-bracket[9,10] ident[10,11] right-curly-bracket[11,12] right-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[1,14]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,13] name="color" name[2,7] value[8,13]
      value: SimpleBlock[8,13] value="{"
        value: SimpleBlock[9,12] value="{"
          value: Ident[10,11] value="x"
```

## prints {"mode":"beautify"}: code

```
a {
  color: {{x}};
}

```

## prints {"mode":"minify"}: code

```
a{color:{{x}}}
```

## prints {"mode":"copy"}: code

```
a{color:{{x}}}
```
