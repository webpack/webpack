## tokenizes: tokens

```
{[0,1] function[4,12] name[13,16] ([16,17] )[17,18] {[19,20] }[20,21] var[24,27] name[28,31] =[32,33] num[34,35] ;[35,36] }[37,38] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body: BlockStatement[0,38]
    body[0]: FunctionDeclaration[4,21]
      id: Identifier[13,16] name="foo"
      body: BlockStatement[19,21]
    body[1]: VariableDeclaration[24,36] kind="var"
      declarations: VariableDeclarator[28,35]
        id: Identifier[28,31] name="foo"
        init: Literal[34,35] value=1 raw="1"
```

## parses: errors

```
warning[28,31]:var-redeclaration
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Identifier 'foo' has already been declared (3:6)
```
