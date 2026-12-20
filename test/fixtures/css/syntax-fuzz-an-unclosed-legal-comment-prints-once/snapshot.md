## tokenizes: tokens

```
left-curly-bracket[0,1] delim[1,2] error[5,5]:eof-in-comment comment[2,5|4,5|2,4]/* end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[0,5]
```

## parses: errors

```
error[5,5]:eof-in-comment error[5,5]:eof-in-qualified-rule
```

## prints {"mode":"beautify"}: code

```
 {
  &/*!*/;
}

```

## prints {"mode":"minify"}: code

```
{&/*!*/}
```

## prints {"mode":"copy"}: code

```
{&/*!
```
