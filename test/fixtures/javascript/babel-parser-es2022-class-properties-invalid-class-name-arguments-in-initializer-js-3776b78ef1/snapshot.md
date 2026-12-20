## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[12,13] =[14,15] class[16,21] name[22,31] {[32,33] }[33,34] ;[34,35] }[36,37] end=38
```

## parses: tree

```
Program[0,38] sourceType="module"
  body: ClassDeclaration[0,37]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,37]
      body: PropertyDefinition[12,35]
        key: Identifier[12,13] name="x"
        value: ClassExpression[16,34]
          id: Identifier[22,31] name="arguments"
          body: ClassBody[32,34]
```

## parses: errors

```
warning[22,31]:arguments-in-class warning[22,31]:strict-eval-arguments-binding
```

## prints {"mode":"beautify"}: code

```
throws: Cannot use 'arguments' in class field initializer (2:12)
```
