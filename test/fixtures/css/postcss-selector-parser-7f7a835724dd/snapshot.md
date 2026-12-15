## tokenizes: tokens

```
comment[0,17|2,15|0,2]/* left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[17,28]
  rules: QualifiedRule[17,28] block[17,28]
    declarations: Declaration[18,27] name="color" name[18,23] value[24,27]
      value: Ident[24,27] value="red"
```

## prints {"mode":"beautify"}: code

```
/**
 * Hello!
 */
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
/**
 * Hello!
 */{color:red}
```
