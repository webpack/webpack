## tokenizes: tokens

```
error[2,2]:missing-unicode-escape end=2
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,2]:missing-unicode-escape
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Expecting Unicode escape sequence \uXXXX (1:2)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[2,2]:missing-unicode-escape
```
