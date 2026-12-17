## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] var[15,18] name[19,22] ;[22,23] [[24,25] name[25,28] .[28,29] name[29,30] ,[30,31] name[32,35] .[35,36] name[36,37] ,[37,38] name[39,42] .[42,43] name[43,44] ][44,45] =[46,47] name[48,53] ;[53,54] }[55,56] ([56,57] )[57,58] )[58,59] ;[59,60] end=60
```

## parses: tree

```
Program[0,60] sourceType="module"
  body: ExpressionStatement[0,60]
    expression: CallExpression[1,58]
      callee: FunctionExpression[1,56]
        body: BlockStatement[13,56]
          body[0]: VariableDeclaration[15,23] kind="var"
            declarations: VariableDeclarator[19,22]
              id: Identifier[19,22] name="obj"
          body[1]: ExpressionStatement[24,54]
            expression: AssignmentExpression[24,53] operator="="
              left: ArrayPattern[24,45]
                elements[0]: MemberExpression[25,30]
                  object: Identifier[25,28] name="obj"
                  property: Identifier[29,30] name="a"
                elements[1]: MemberExpression[32,37]
                  object: Identifier[32,35] name="obj"
                  property: Identifier[36,37] name="b"
                elements[2]: MemberExpression[39,44]
                  object: Identifier[39,42] name="obj"
                  property: Identifier[43,44] name="c"
              right: Identifier[48,53] name="array"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    var obj;
    [obj.a, obj.b, obj.c] = array;
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){var obj;[obj.a,obj.b,obj.c]=array})();
```

## prints {"mode":"copy"}: code

```
(function () { var obj; [obj.a, obj.b, obj.c] = array; }());
```
