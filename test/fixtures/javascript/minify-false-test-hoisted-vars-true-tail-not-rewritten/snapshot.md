## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] num[10,11] ;[11,12] if[12,14] ([14,15] ([15,16] name[16,21] ++/--[21,23] ,[23,24] true[24,28] )[28,29] )[29,30] {[30,31] if[31,33] ([33,34] name[34,39] )[39,40] var[40,43] name[44,50] =[50,51] num[51,52] }[52,53] name[53,60] .[60,61] name[61,64] ([64,65] name[65,70] ,[70,71] name[71,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,9] name="count"
      init: Literal[10,11] value=0 raw="0"
  body[1]: IfStatement[12,53]
    test: SequenceExpression[16,28]
      expressions[0]: UpdateExpression[16,23] operator="++"
        argument: Identifier[16,21] name="count"
      expressions[1]: Literal[24,28] value=true raw="true"
    consequent: BlockStatement[30,53]
      body: IfStatement[31,52]
        test: Identifier[34,39] name="count"
        consequent: VariableDeclaration[40,52] kind="var"
          declarations: VariableDeclarator[44,52]
            id: Identifier[44,50] name="ignore"
            init: Literal[51,52] value=9 raw="9"
  body[2]: ExpressionStatement[53,79]
    expression: CallExpression[53,78]
      callee: MemberExpression[53,64]
        object: Identifier[53,60] name="console"
        property: Identifier[61,64] name="log"
      arguments[0]: Identifier[65,70] name="count"
      arguments[1]: Identifier[71,77] name="ignore"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
if (count++, true) {
  if (count) var ignore = 9;
}
console.log(count, ignore);
```

## prints {"mode":"minify"}: code

```
var count=0;if(count++,true){if(count)var ignore=9}console.log(count,ignore);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var count=0;if(count++,1)if(count)var ignore=9;console.log(count,ignore);
```

## prints {"mode":"copy"}: code

```
var count=0;if((count++,true)){if(count)var ignore=9}console.log(count,ignore);

```
