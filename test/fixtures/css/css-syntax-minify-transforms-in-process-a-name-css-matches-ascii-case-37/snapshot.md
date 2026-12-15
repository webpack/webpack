## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,25] colon[25,26] function[26,36|26,35] ident[36,39] right-parenthesis[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[0,41]
  rules: QualifiedRule[0,41] block[1,41]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,40] name="font-variant-alternates" name[2,25] value[26,40]
      value: Function[26,40] name="stylistic" name[26,35]
        value: Ident[36,39] value="Foo"
```

## prints {"mode":"beautify"}: code

```
a {
  font-variant-alternates: stylistic(Foo);
}

```

## prints {"mode":"minify"}: code

```
a{font-variant-alternates:stylistic(Foo)}
```

## prints {"mode":"copy"}: code

```
a{font-variant-alternates:stylistic(Foo)}
```
