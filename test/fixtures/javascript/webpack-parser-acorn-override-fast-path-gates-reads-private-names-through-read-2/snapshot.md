## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" =[13,14] this[15,19] .[19,20] privateId[20,28|21,28]="missing" ;[28,29] }[30,31] end=31
```

## parses: tree

```
Program[0,31] sourceType="module"
  body: ClassDeclaration[0,31]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,31]
      body: PropertyDefinition[10,29]
        key: PrivateIdentifier[10,12] name="a"
        value: MemberExpression[15,28]
          object: ThisExpression[15,19]
          property: PrivateIdentifier[20,28] name="missing"
```

## parses: errors

```
warning[20,28]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#missing' must be declared in an enclosing class (1:20)
```

## parses {"options":{"ecmaVersion":"latest","sourceType":"script","comments":false,"allowHashBang":false,"allowReturnOutsideFunction":false,"ranges":true}}: estree

```
throws: Private field '#missing' must be declared in an enclosing class (1:20)
```
