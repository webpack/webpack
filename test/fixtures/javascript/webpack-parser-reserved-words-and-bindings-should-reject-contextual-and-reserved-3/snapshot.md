## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] name[10,11] =[12,13] name[14,23] ;[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: ClassDeclaration[0,26]
    id: Identifier[6,7] name="C"
    body: ClassBody[8,26]
      body: PropertyDefinition[10,24]
        key: Identifier[10,11] name="x"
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
