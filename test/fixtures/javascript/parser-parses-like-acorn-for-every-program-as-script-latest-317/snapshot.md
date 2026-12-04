## tokenizes: tokens

```
class[0,5] name[6,7] {[8,9] }[9,10] class[11,16] name[17,18] {[19,20] }[20,21] end=21
```

## parses: tree

```
Program[0,21] sourceType="module"
  body[0]: ClassDeclaration[0,10]
    id: Identifier[6,7] name="A"
    body: ClassBody[8,10]
  body[1]: ClassDeclaration[11,21]
    id: Identifier[17,18] name="A"
    body: ClassBody[19,21]
```

## parses: errors

```
warning[17,18]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'A' has already been declared (1:17)
```
