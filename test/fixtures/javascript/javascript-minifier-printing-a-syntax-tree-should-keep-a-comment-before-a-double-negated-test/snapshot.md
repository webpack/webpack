## tokenizes: tokens

```
while[0,5] ([6,7] comment[7,15|9,13|7,9]/* !/~[16,17] !/~[17,18] ([18,19] name[19,22] .[22,23] name[23,24] =[25,26] name[27,30] ([30,31] )[31,32] )[32,33] )[33,34] name[35,38] ([38,39] )[39,40] ;[40,41] if[42,44] ([45,46] comment[46,54|48,52|46,48]/* !/~[55,56] !/~[56,57] ([57,58] name[58,61] .[61,62] name[62,63] =[64,65] name[66,69] ([69,70] )[70,71] )[71,72] )[72,73] name[74,77] ([77,78] )[78,79] ;[79,80] end=81
```

## parses: tree

```
Program[0,81] sourceType="module"
  body[0]: WhileStatement[0,41]
    test: UnaryExpression[16,33] prefix operator="!"
      argument: UnaryExpression[17,33] prefix operator="!"
        argument: AssignmentExpression[19,32] operator="="
          left: MemberExpression[19,24]
            object: Identifier[19,22] name="obj"
            property: Identifier[23,24] name="x"
          right: CallExpression[27,32]
            callee: Identifier[27,30] name="foo"
    body: ExpressionStatement[35,41]
      expression: CallExpression[35,40]
        callee: Identifier[35,38] name="use"
  body[1]: IfStatement[42,80]
    test: UnaryExpression[55,72] prefix operator="!"
      argument: UnaryExpression[56,72] prefix operator="!"
        argument: AssignmentExpression[58,71] operator="="
          left: MemberExpression[58,63]
            object: Identifier[58,61] name="obj"
            property: Identifier[62,63] name="y"
          right: CallExpression[66,71]
            callee: Identifier[66,69] name="foo"
    consequent: ExpressionStatement[74,80]
      expression: CallExpression[74,79]
        callee: Identifier[74,77] name="use"
```

## prints {"mode":"beautify"}: code

```
while (!!(obj.x = foo())) use();
if (!!(obj.y = foo())) use();
```

## prints {"mode":"minify"}: code

```
while(!!(obj.x=foo()))use();if(!!(obj.y=foo()))use();
```

## prints {"mode":"copy"}: code

```
while (/*! a */ !!(obj.x = foo())) use();
if (/*! b */ !!(obj.y = foo())) use();

```
