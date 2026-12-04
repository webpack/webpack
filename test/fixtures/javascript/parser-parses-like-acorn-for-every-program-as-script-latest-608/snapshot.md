## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] new[15,23]="new" error[15,23]:invalid-escaped-reserved-word end=15
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: FunctionDeclaration[0,32]
    id: Identifier[9,10] name="f"
    body: BlockStatement[13,32]
      body: ExpressionStatement[15,30]
        expression: MetaProperty[15,30]
          meta: Identifier[15,23] name="new"
          property: Identifier[24,30] name="target"
```

## parses: errors

```
warning[15,23]:invalid-escaped-reserved-word
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Escape sequence in keyword new (1:15)
```
