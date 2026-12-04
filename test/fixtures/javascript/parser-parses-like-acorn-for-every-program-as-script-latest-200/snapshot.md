## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] name[14,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: PropertyDefinition[10,23]
        key: Identifier[10,11] name="a"
        value: Identifier[14,23] name="arguments"
```

## parses: errors

```
warning[14,23]:arguments-in-class
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Cannot use 'arguments' in class field initializer (1:14)
```
