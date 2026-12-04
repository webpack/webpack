## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[9,15] [[16,17] name[17,23] ][23,24] ([24,25] )[25,26] {[26,27] }[27,28] ;[28,29] }[29,30] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,30]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,30]
      body: MethodDefinition[9,28] computed static kind="method"
        key: Identifier[17,23] name="static"
        value: FunctionExpression[24,28]
          body: BlockStatement[26,28]
```

## parses: errors

```
warning[17,23]:unexpected-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'static' is reserved (1:17)
```
