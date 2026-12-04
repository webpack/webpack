## tokenizes: tokens

```
comment[0,3|2,3|0,2]#! num[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[4,5]
    expression: Literal[4,5] value=1 raw="1"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
#!x
1;
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: errors

```
error[1,2]:invalid-or-unexpected-token
```
