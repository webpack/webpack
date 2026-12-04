## tokenizes: tokens

```
class[0,5] name[6,7] extends[8,15] class[16,21] {[22,23] }[23,24] {[25,26] name[29,40] ([40,41] )[41,42] {[43,44] new[45,48] super[49,54] ([54,55] )[55,56] }[57,58] }[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body: ClassDeclaration[0,60]
    id: Identifier[6,7] name="A"
    superClass: ClassExpression[16,24]
      body: ClassBody[22,24]
    body: ClassBody[25,60]
      body: MethodDefinition[29,58] kind="constructor"
        key: Identifier[29,40] name="constructor"
        value: FunctionExpression[40,58]
          body: BlockStatement[43,58]
            body: ExpressionStatement[45,56]
              expression: NewExpression[45,56]
                callee: Super[49,54]
```

## parses: errors

```
warning[49,54]:unsupported-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Invalid use of 'super' (2:22)
```
