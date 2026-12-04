## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] name[7,10] name[11,12] ;[12,13] name[14,17] name[18,19] ;[19,20] error[22,24]:invalid-regular-expression end=22
```

## parses: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,13] kind="let"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
  body[2]: VariableDeclaration[14,20] kind="let"
    declarations: VariableDeclarator[18,19]
      id: Identifier[18,19] name="a"
  body[3]: ExpressionStatement[21,25]
    expression: Literal[21,24] raw="/(/"
  body[4]: ExpressionStatement[26,29]
    expression: Literal[26,29] raw="/(/"
```

## parses: errors

```
warning[11,12]:var-redeclaration warning[18,19]:var-redeclaration warning[22,24]:invalid-regular-expression warning[27,29]:invalid-regular-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:11)
```

## parses {"entry":"parseProgram","options":{}}: tree

```
Program[0,29] sourceType="module"
  body[0]: VariableDeclaration[0,6] kind="let"
    declarations: VariableDeclarator[4,5]
      id: Identifier[4,5] name="a"
  body[1]: VariableDeclaration[7,13] kind="let"
    declarations: VariableDeclarator[11,12]
      id: Identifier[11,12] name="a"
  body[2]: VariableDeclaration[14,20] kind="let"
    declarations: VariableDeclarator[18,19]
      id: Identifier[18,19] name="a"
  body[3]: ExpressionStatement[21,25]
    expression: Literal[21,24] raw="/(/"
  body[4]: ExpressionStatement[26,29]
    expression: Literal[26,29] raw="/(/"
```

## parses {"entry":"parseProgram","options":{}}: errors

```
warning[11,12]:var-redeclaration warning[18,19]:var-redeclaration warning[22,24]:invalid-regular-expression warning[27,29]:invalid-regular-expression
```
