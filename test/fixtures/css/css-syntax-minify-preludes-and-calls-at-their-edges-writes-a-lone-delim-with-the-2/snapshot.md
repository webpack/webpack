## tokenizes: tokens

```
warning[0,1]:invalid-escape delim[0,1] whitespace[1,2] left-curly-bracket[2,3] ident[3,4] colon[4,5] ident[5,6] right-curly-bracket[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
  rules: QualifiedRule[0,7] block[2,7]
    prelude[0]: Delim[0,1] value="�"
    prelude[1]: Whitespace[1,2] value="\n"
    declarations: Declaration[3,6] name="x" name[3,4] value[5,6]
      value: Ident[5,6] value="y"
```

## parses: errors

```
warning[0,1]:invalid-escape
```

## prints {"mode":"beautify"}: code

```
\
 {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
\
{x:y}
```

## prints {"mode":"copy"}: code

```
\
{x:y}
```
