## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] end=2
```

## parses: tree

```
Stylesheet[0,2]
  rules: QualifiedRule[0,2] block[0,2]
```

## parses: errors

```
error[2,2]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
  a;
}

```

## prints {"mode":"minify"}: code

```
{a}
```

## prints {"mode":"copy"}: code

```
{a
```
