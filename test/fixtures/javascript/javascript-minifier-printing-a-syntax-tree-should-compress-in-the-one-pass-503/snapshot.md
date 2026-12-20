## tokenizes: tokens

```
name[0,6] .[6,7] name[7,13] ([13,14] {[14,15] }[15,16] ,[16,17] null[17,21] )[21,22] ;[22,23] name[23,29] .[29,30] name[30,36] ([36,37] {[37,38] }[38,39] ,[39,40] string[40,44|41,43]="ab" )[44,45] ;[45,46] name[46,52] .[52,53] name[53,59] ([59,60] {[60,61] }[61,62] ,[62,63] void[63,67] num[68,69] )[69,70] ;[70,71] name[71,77] .[77,78] name[78,84] ([84,85] {[85,86] }[86,87] ,[87,88] num[88,89] )[89,90] end=90
```

## parses: tree

```
Program[0,90] sourceType="module"
  body[0]: ExpressionStatement[0,23]
    expression: CallExpression[0,22]
      callee: MemberExpression[0,13]
        object: Identifier[0,6] name="Object"
        property: Identifier[7,13] name="create"
      arguments[0]: ObjectExpression[14,16]
      arguments[1]: Literal[17,21] raw="null"
  body[1]: ExpressionStatement[23,46]
    expression: CallExpression[23,45]
      callee: MemberExpression[23,36]
        object: Identifier[23,29] name="Object"
        property: Identifier[30,36] name="create"
      arguments[0]: ObjectExpression[37,39]
      arguments[1]: Literal[40,44] value="ab" raw="\"ab\""
  body[2]: ExpressionStatement[46,71]
    expression: CallExpression[46,70]
      callee: MemberExpression[46,59]
        object: Identifier[46,52] name="Object"
        property: Identifier[53,59] name="create"
      arguments[0]: ObjectExpression[60,62]
      arguments[1]: UnaryExpression[63,69] prefix operator="void"
        argument: Literal[68,69] value=0 raw="0"
  body[3]: ExpressionStatement[71,90]
    expression: CallExpression[71,90]
      callee: MemberExpression[71,84]
        object: Identifier[71,77] name="Object"
        property: Identifier[78,84] name="create"
      arguments[0]: ObjectExpression[85,87]
      arguments[1]: Literal[88,89] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
Object.create({}, null);
Object.create({}, "ab");
Object.create({}, void 0);
Object.create({}, 1);
```

## prints {"mode":"minify"}: code

```
Object.create({},null);Object.create({},"ab");Object.create({},void 0);Object.create({},1);
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
Object.create({},null),Object.create({},"ab"),Object.create({},1);
```

## prints {"mode":"copy"}: code

```
Object.create({},null);Object.create({},"ab");Object.create({},void 0);Object.create({},1)
```
