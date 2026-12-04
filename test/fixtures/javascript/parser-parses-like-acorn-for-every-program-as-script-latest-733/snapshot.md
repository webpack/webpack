## tokenizes: tokens

```
{[0,1] var[2,5] name[6,7] ;[7,8] function[9,17] name[18,19] ([19,20] )[20,21] {[22,23] }[23,24] }[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body: BlockStatement[0,26]
    body[0]: VariableDeclaration[2,8] kind="var"
      declarations: VariableDeclarator[6,7]
        id: Identifier[6,7] name="f"
    body[1]: FunctionDeclaration[9,24]
      id: Identifier[18,19] name="f"
      body: BlockStatement[22,24]
```

## parses: errors

```
warning[18,19]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'f' has already been declared (1:18)
```
