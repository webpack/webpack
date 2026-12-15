## tokenizes: tokens

```
left-curly-bracket[0,1] left-curly-bracket[1,2] ident[2,3] error[5,5]:eof-in-comment comment[3,5|5,5|3,5]/* end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[0,5]
    rules: QualifiedRule[1,5] block[1,5]
```

## parses: errors

```
error[5,5]:eof-in-comment error[5,5]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
   {
    y/**/;
  }
}

```

## prints {"mode":"minify"}: code

```
{{y/**/}}
```

## prints {"mergeDistantRules":true,"mode":"minify"}: code

```
{{y/**/}}
```

## prints {"mode":"copy"}: code

```
{{y/*
```
