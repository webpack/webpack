## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] comment[2,6|4,4|2,4]/* whitespace[6,7] ident[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[0,8]
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
  y/**/ z;
}

```

## prints {"mode":"minify"}: code

```
{y/**/ z}
```

## prints {"mode":"copy"}: code

```
{y/**/ z
```
