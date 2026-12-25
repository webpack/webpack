## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] colon[2,3] left-curly-bracket[3,4] ident[4,5] colon[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[0,6]
    declarations: Declaration[1,6] name="a" name[1,2] value[3,6]
      value: SimpleBlock[3,6] value="{"
        value[0]: Ident[4,5] value="a"
        value[1]: Colon[5,6] value=":"
```

## prints {"mode":"beautify"}: code

```
 {
  a: {
    a: ;
  };
}

```

## prints {"mode":"minify"}: code

```
{a:{a:
```

## prints {"mode":"copy"}: code

```
{a:{a:
```
