## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,15|8,14] ident[15,18] comma[18,19] ident[19,24] right-parenthesis[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[1,26]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,25] name="color" name[2,7] value[8,25]
      value: Function[8,25] name="var" name[8,14]
        value[0]: Ident[15,18] value="--x"
        value[1]: Comma[18,19] value=","
        value[2]: Ident[19,24] value="WHITE"
```

## prints {"mode":"beautify"}: code

```
a {
  color: v\61 r(--x, WHITE);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x,WHITE)}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 120"]}}: code

```
a{color:var(--x,WHITE)}
```

## prints {"mode":"copy"}: code

```
a{color:v\61 r(--x,WHITE)}
```
