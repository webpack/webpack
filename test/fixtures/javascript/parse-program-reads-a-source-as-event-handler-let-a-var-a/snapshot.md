## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] var[7,10] name[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,12] kind="var"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
```

## parses: errors

```
warning[11,12]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:11)
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: tree

```
Program[0,12] sourceType="script"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,12] kind="var"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
```

## parses {"entry":"parseProgram","options":{"sourceType":"event-handler"}}: errors

```
warning[11,12]:var-redeclaration
```
