## tokenizes: tokens

```
var[0,3] name[4,7] ,[7,8] name[9,10] ,[10,11] name[12,13] ,[13,14] name[15,18] ;[18,19] name[20,23] =[24,25] !/~[26,27] ([27,28] name[28,29] ([29,30] )[30,31] ,[31,32] name[33,34] ([34,35] )[35,36] ,[36,37] name[38,41] ([41,42] )[42,43] )[43,44] ;[44,45] end=46
```

## parses: tree

```
Program[0,46] sourceType="module"
  body[0]: VariableDeclaration[0,19] kind="var"
    declarations[0]: VariableDeclarator[4,7]
      id: Identifier[4,7] name="foo"
    declarations[1]: VariableDeclarator[9,10]
      id: Identifier[9,10] name="x"
    declarations[2]: VariableDeclarator[12,13]
      id: Identifier[12,13] name="y"
    declarations[3]: VariableDeclarator[15,18]
      id: Identifier[15,18] name="bar"
  body[1]: ExpressionStatement[20,45]
    expression: AssignmentExpression[20,44] operator="="
      left: Identifier[20,23] name="foo"
      right: UnaryExpression[26,44] prefix operator="!"
        argument: SequenceExpression[28,43]
          expressions[0]: CallExpression[28,31]
            callee: Identifier[28,29] name="x"
          expressions[1]: CallExpression[33,36]
            callee: Identifier[33,34] name="y"
          expressions[2]: CallExpression[38,43]
            callee: Identifier[38,41] name="bar"
```

## prints {"mode":"beautify"}: code

```
var foo, x, y, bar;
foo = !(x(), y(), bar());
```

## prints {"mode":"minify"}: code

```
var foo,x,y,bar;foo=!(x(),y(),bar());
```

## prints {"compress":{"defaults":false,"sequences":true},"mangle":false,"mode":"minify"}: code

```
var foo=!(x(),y(),bar()),x,y,bar;
```

## prints {"mode":"copy"}: code

```
var foo, x, y, bar;
foo = !(x(), y(), bar());

```
