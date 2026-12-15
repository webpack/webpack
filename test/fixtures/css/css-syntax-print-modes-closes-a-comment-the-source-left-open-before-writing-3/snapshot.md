## tokenizes: tokens

```
whitespace[0,1] left-curly-bracket[1,2] whitespace[2,3] ident[3,4] comment[4,8|6,6|4,6]/* semicolon[8,9] whitespace[9,10] right-curly-bracket[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
  rules: QualifiedRule[1,11] block[1,11]
```

## parses: errors

```
warning[8,9]:missing-qualified-rule-block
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
 {
y/**/;
}
```
