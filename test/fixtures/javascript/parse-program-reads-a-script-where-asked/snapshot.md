## tokenizes: tokens

```
with[0,4] ([5,6] name[6,7] )[7,8] {[9,10] }[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="script"
  body: WithStatement[0,11]
    object: Identifier[6,7] name="a"
    body: BlockStatement[9,11]
```

## prints {"mode":"minify"}: code

```
throws: 'with' in strict mode (1:0)
```

## parses {"entry":"parseProgram","options":{"sourceType":"script"}}: tree

```
Program[0,11] sourceType="script"
  body: WithStatement[0,11]
    object: Identifier[6,7] name="a"
    body: BlockStatement[9,11]
```

## parses {"entry":"parseProgram","options":{}}: tree

```
undefined
```

## parses {"entry":"parseProgram","options":{}}: errors

```
error[0,4]:strict-with
```
