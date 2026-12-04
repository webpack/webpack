## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" =[13,14] this[15,19] .[19,20] privateId[20,22|21,22]="b" ;[22,23] }[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ClassDeclaration[0,25]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,25]
      body: PropertyDefinition[10,23]
        key: PrivateIdentifier[10,12] name="a"
        value: MemberExpression[15,22]
          object: ThisExpression[15,19]
          property: PrivateIdentifier[20,22] name="b"
```

## parses: errors

```
warning[20,22]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#b' must be declared in an enclosing class (1:20)
```
