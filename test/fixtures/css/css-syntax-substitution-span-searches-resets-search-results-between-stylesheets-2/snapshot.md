## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,7] colon[7,8] function[8,14|8,13] ident[14,17] right-parenthesis[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[1,19]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,18] name="color" name[2,7] value[8,18]
      value: Function[8,18] name="var" name[8,13]
        value: Ident[14,17] value="--x"
```

## prints {"mode":"beautify"}: code

```
a {
  color: v\61r(--x);
}

```

## prints {"mode":"minify"}: code

```
a{color:var(--x)}
```

## prints {"mode":"copy"}: code

```
a{color:v\61r(--x)}
```
