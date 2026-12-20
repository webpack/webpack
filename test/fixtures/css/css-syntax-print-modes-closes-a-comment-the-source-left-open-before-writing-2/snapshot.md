## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] comment[2,6|4,4|2,4]/* right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[0,7]
```

## parses: errors

```
warning[6,7]:unexpected-right-curly-bracket
```

## prints {"mode":"beautify"}: code

```
 {
  y/**/;
}

```

## prints {"mode":"minify"}: code

```
{y/**/}
```

## prints {"mode":"copy"}: code

```
{y/**/}
```
