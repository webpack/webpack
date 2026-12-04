## tokenizes: tokens

```
switch[0,6] ([7,8] name[8,9] )[9,10] {[11,12] case[13,17] num[18,19] :[19,20] name[21,24] name[25,26] ;[26,27] case[28,32] num[33,34] :[34,35] name[36,39] name[40,41] ;[41,42] }[43,44] end=44
```

## parses: tree

```
Program[0,44] sourceType="module"
  body: SwitchStatement[0,44]
    discriminant: Identifier[8,9] name="x"
    cases[0]: SwitchCase[13,27]
      test: Literal[18,19] value=1 raw="1"
      consequent: VariableDeclaration[21,27] kind="let"
        declarations: VariableDeclarator[25,26]
          id: Identifier[25,26] name="a"
    cases[1]: SwitchCase[28,42]
      test: Literal[33,34] value=2 raw="2"
      consequent: VariableDeclaration[36,42] kind="let"
        declarations: VariableDeclarator[40,41]
          id: Identifier[40,41] name="a"
```

## parses: errors

```
warning[40,41]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'a' has already been declared (1:40)
```
