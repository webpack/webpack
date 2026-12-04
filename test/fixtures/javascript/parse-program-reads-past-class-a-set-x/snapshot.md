## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,13] name[14,15] ([15,16] )[16,17] {[18,19] }[19,20] }[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,22]
      body: MethodDefinition[10,20] kind="set"
        key: Identifier[14,15] name="x"
        value: FunctionExpression[15,20]
          body: BlockStatement[18,20]
```

## parses: errors

```
warning[15,16]:bad-setter-arity
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: setter should have exactly one param (1:15)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,22] sourceType="module"
  body: ClassDeclaration[0,22]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,22]
      body: MethodDefinition[10,20] kind="set"
        key: Identifier[14,15] name="x"
        value: FunctionExpression[15,20]
          body: BlockStatement[18,20]
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[15,16]:bad-setter-arity
```
