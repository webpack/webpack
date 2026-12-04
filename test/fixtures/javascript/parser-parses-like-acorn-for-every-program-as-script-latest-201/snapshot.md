## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] ([14,15] )[15,16] =>[17,19] name[20,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body: PropertyDefinition[10,29]
        key: Identifier[10,11] name="a"
        value: ArrowFunctionExpression[14,29] expression
          body: Identifier[20,29] name="arguments"
```

## parses: errors

```
warning[20,29]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'arguments' in class field initializer (1:20)
```
