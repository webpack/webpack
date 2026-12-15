## tokenizes: tokens

```
left-curly-bracket[0,1] ident[1,2] right-curly-bracket[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
  rules: QualifiedRule[0,3] block[0,3]
```

## parses: errors

```
warning[2,3]:unexpected-right-curly-bracket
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

## parses {"entry":"parseAComponentValue"}: tree

```
SimpleBlock[0,3] value="{"
  value: Ident[1,2] value="a"
```

## prints {"mode":"copy"}: code

```
{a}
```
