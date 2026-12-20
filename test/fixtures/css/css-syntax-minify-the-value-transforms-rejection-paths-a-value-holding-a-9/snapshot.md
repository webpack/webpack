## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,12] colon[12,13] function[13,17|13,16] ident[17,20] right-parenthesis[20,21] function[21,25|21,24] string[25,34|26,33] right-parenthesis[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: QualifiedRule[0,36] block[1,36]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,35] name="background" name[2,12] value[13,35]
      value[0]: Function[13,21] name="var" name[13,16]
        value: Ident[17,20] value="--a"
      value[1]: Function[21,35] name="url" name[21,24]
        value: String[25,34] value="a b.png" value[26,33]
```

## prints {"mode":"beautify"}: code

```
a {
  background: var(--a) url("a b.png");
}

```

## prints {"mode":"minify"}: code

```
a{background:var(--a)url("a b.png")}
```

## prints {"mode":"copy"}: code

```
a{background:var(--a)url("a b.png")}
```
