## tokenizes: tokens

```
error[1,16]:invalid-regular-expression end=1
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: Literal[0,16] raw="/\\P{RGI_Emoji}/v"
```

## parses: errors

```
warning[1,16]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid regular expression: /\P{RGI_Emoji}/: Invalid property name (1:1)
```
