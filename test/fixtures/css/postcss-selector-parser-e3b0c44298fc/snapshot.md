## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,6] colon[6,7] ident[7,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[0,11] block[0,11]
    declarations: Declaration[1,10] name="color" name[1,6] value[7,10]
      value: Ident[7,10] value="red"
```

## prints {"mode":"beautify"}: code

```
 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
{color:red}
```

## prints {"mode":"copy"}: code

```
{color:red}
```
