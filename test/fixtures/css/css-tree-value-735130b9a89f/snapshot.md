## tokenizes: tokens

```
ident[0,1] left-curly-bracket[1,2] ident[2,3] colon[3,4] function[4,8|4,7] delim[8,9] delim[9,10] right-parenthesis[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[1,12]
    prelude: Ident[0,1] value="a"
    declarations: Declaration[2,11] name="p" name[2,3] value[4,11]
      value: Function[4,11] name="var" name[4,7]
        value[0]: Delim[8,9] value="-"
        value[1]: Delim[9,10] value="!"
```

## prints {"mode":"beautify"}: code

```
a {
  p: var(-!);
}

```

## prints {"mode":"minify"}: code

```
a{p:var(-!)}
```

## prints {"mode":"copy"}: code

```
a{p:var(-!)}
```
