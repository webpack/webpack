## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] num[10,11] ;[11,12] if[12,14] ([14,15] ([15,16] name[16,21] ++/--[21,23] ,[23,24] false[24,29] )[29,30] )[30,31] {[31,32] if[32,34] ([34,35] name[35,42] ([42,43] )[43,44] )[44,45] var[45,48] name[49,55] =[55,56] name[56,59] ([59,60] )[60,61] }[61,62] else[62,66] name[67,74] .[74,75] name[75,78] ([78,79] string[79,85|80,84]="else" )[85,86] ;[86,87] name[87,94] .[94,95] name[95,98] ([98,99] name[99,104] ,[104,105] typeof[105,111] name[112,118] )[118,119] ;[119,120] end=121
```

## parses: tree

```
Program[0,121] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,9] name="count"
      init: Literal[10,11] value=0 raw="0"
  body[1]: IfStatement[12,87]
    test: SequenceExpression[16,29]
      expressions[0]: UpdateExpression[16,23] operator="++"
        argument: Identifier[16,21] name="count"
      expressions[1]: Literal[24,29] value=false raw="false"
    consequent: BlockStatement[31,62]
      body: IfStatement[32,61]
        test: CallExpression[35,44]
          callee: Identifier[35,42] name="unknown"
        consequent: VariableDeclaration[45,61] kind="var"
          declarations: VariableDeclarator[49,61]
            id: Identifier[49,55] name="ignore"
            init: CallExpression[56,61]
              callee: Identifier[56,59] name="bad"
    alternate: ExpressionStatement[67,87]
      expression: CallExpression[67,86]
        callee: MemberExpression[67,78]
          object: Identifier[67,74] name="console"
          property: Identifier[75,78] name="log"
        arguments: Literal[79,85] value="else" raw="\"else\""
  body[2]: ExpressionStatement[87,120]
    expression: CallExpression[87,119]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments[0]: Identifier[99,104] name="count"
      arguments[1]: UnaryExpression[105,118] prefix operator="typeof"
        argument: Identifier[112,118] name="ignore"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
if (count++, false) {
  if (unknown()) var ignore = bad();
} else console.log("else");
console.log(count, typeof ignore);
```

## prints {"mode":"minify"}: code

```
var count=0;if(count++,false){if(unknown())var ignore=bad()}else console.log("else");console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var count=0;if(count++,0){if(unknown())var ignore=bad()}else console.log(`else`);console.log(count,typeof ignore);
```

## prints {"mode":"copy"}: code

```
var count=0;if((count++,false)){if(unknown())var ignore=bad()}else console.log("else");console.log(count,typeof ignore);

```
