## tokenizes: tokens

```
([0,1] this[1,5] .[5,6] name[6,7] ++/--[7,9] )[9,10] .[10,11] name[11,19] ([19,20] )[20,21] new[22,25] ([26,27] name[27,28] ++/--[28,30] )[30,31] ;[31,32] ([33,34] name[34,35] ++/--[35,37] )[37,38] ([38,39] )[39,40] ;[40,41] const[42,47] name[48,52] =[53,54] name[55,61] ([61,62] this[62,66] .[66,67] name[67,79] ++/--[79,81] )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,21]
      callee: MemberExpression[0,19]
        object: UpdateExpression[1,9] operator="++"
          argument: MemberExpression[1,7]
            object: ThisExpression[1,5]
            property: Identifier[6,7] name="x"
        property: Identifier[11,19] name="toString"
  body[1]: ExpressionStatement[22,32]
    expression: NewExpression[22,31]
      callee: UpdateExpression[27,30] operator="++"
        argument: Identifier[27,28] name="r"
  body[2]: ExpressionStatement[33,41]
    expression: CallExpression[33,40]
      callee: UpdateExpression[34,37] operator="++"
        argument: Identifier[34,35] name="x"
  body[3]: VariableDeclaration[42,83] kind="const"
    declarations: VariableDeclarator[48,82]
      id: Identifier[48,52] name="uuid"
      init: CallExpression[55,82]
        callee: Identifier[55,61] name="String"
        arguments: UpdateExpression[62,81] operator="++"
          argument: MemberExpression[62,79]
            object: ThisExpression[62,66]
            property: Identifier[67,79] name="_uuidCounter"
```

## prints {"mode":"beautify"}: code

```
(this.x++).toString();
new (r++)();
(x++)();
const uuid = String(this._uuidCounter++);
```

## prints {"mode":"minify"}: code

```
(this.x++).toString();new(r++);(x++)();const uuid=String(this._uuidCounter++);
```

## prints {"mode":"copy"}: code

```
(this.x++).toString()
new (r++);
(x++)();
const uuid = String(this._uuidCounter++);

```
