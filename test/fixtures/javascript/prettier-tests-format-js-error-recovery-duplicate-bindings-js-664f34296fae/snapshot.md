## tokenizes: tokens

```
class[0,5] name[6,7] {[7,8] }[8,9] class[12,17] name[18,19] {[19,20] }[20,21] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body[0]: ClassDeclaration[0,9]
    id: Identifier[6,7] name="A"
    body: ClassBody[7,9]
  body[1]: ClassDeclaration[12,21]
    id: Identifier[18,19] name="A"
    body: ClassBody[19,21]
```

## parses: errors

```
warning[18,19]:var-redeclaration
```

## prints {"mode":"beautify"}: code

```
throws: Identifier 'A' has already been declared (1:18)
```
