## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] privateId[10,12|11,12]="a" ;[12,13] privateId[14,16|15,16]="a" }[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,18]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: PropertyDefinition[14,16]
        key: PrivateIdentifier[14,16] name="a"
```

## parses: errors

```
warning[14,16]:private-name-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier '#a' has already been declared (1:14)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,18] sourceType="module"
  body: ClassDeclaration[0,18]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,18]
      body[0]: PropertyDefinition[10,13]
        key: PrivateIdentifier[10,12] name="a"
      body[1]: PropertyDefinition[14,16]
        key: PrivateIdentifier[14,16] name="a"
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[14,16]:private-name-redeclaration
```
