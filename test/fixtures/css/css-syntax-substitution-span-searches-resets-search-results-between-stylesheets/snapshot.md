## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,12|8,11] ident[12,15] right-parenthesis[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: QualifiedRule[0,17] block[1,17]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,16] name="color" name[2,7] value[8,16]
      value: Function[8,16] name="var" name[8,11]
        value: Ident[12,15] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  color: var(--x);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{color:var(--x)}
```
