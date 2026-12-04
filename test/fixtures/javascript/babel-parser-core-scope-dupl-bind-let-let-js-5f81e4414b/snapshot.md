## tokenizes: tokens

```
name[0,3] name[4,7] ,[7,8] name[9,12] ;[12,13] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: VariableDeclaration[0,13] kind="let"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
    declarations[1]: VariableDeclarator[9,12]
      id: Identifier[9,12] name="foo"
```

## parses: errors

```
warning[9,12]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (1:9)
```
