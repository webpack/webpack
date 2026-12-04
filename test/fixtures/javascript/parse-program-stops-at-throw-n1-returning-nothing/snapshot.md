## tokenizes: tokens

```
throw[0,5] num[6,7] end=7
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,5]:newline-after-throw
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Illegal newline after throw (1:5)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[5,5]:newline-after-throw
```
