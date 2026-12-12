## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] num[6,7] ;[7,8] for[8,11] ([11,12] ;[12,13] name[13,14] </>/<=/>=[14,15] name[15,16] ;[16,17] name[17,18] ++/--[18,20] )[20,21] name[21,24] ([24,25] )[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: VariableDeclaration[0,8] kind="var"
    declarations: VariableDeclarator[4,7]
      id: Identifier[4,5] name="a"
      init: Literal[6,7] value=0 raw="0"
  body[1]: ForStatement[8,26]
    test: BinaryExpression[13,16] operator="<"
      left: Identifier[13,14] name="c"
      right: Identifier[15,16] name="b"
    update: UpdateExpression[17,20] operator="++"
      argument: Identifier[17,18] name="c"
    body: ExpressionStatement[21,26]
      expression: CallExpression[21,26]
        callee: Identifier[21,24] name="use"
```

## prints {"mode":"beautify"}: code

```
var a = 0;
for (;c < b; c++) use();
```

## prints {"mode":"minify"}: code

```
var a=0;for(;c<b;c++)use();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":{"toplevel":false}}: code

```
for(;c<b;c++)use();
```

## prints {"mode":"copy"}: code

```
var a=0;for(;c<b;c++)use()
```
