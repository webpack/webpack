## tokenizes: tokens

```
var[0,3] name[4,9] =[9,10] num[10,11] ;[11,12] if[12,14] ([14,15] ([15,16] name[16,21] ++/--[21,23] ,[23,24] false[24,29] )[29,30] )[30,31] {[31,32] if[32,34] ([34,35] name[35,40] )[40,41] var[41,44] name[45,51] =[51,52] name[52,55] ([55,56] )[56,57] }[57,58] name[58,65] .[65,66] name[66,69] ([69,70] name[70,75] ,[75,76] typeof[76,82] name[83,89] )[89,90] ;[90,91] end=92
```

## parses: tree

```
Program[0,92] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,9] name="count"
      init: Literal[10,11] value=0 raw="0"
  body[1]: IfStatement[12,58]
    test: SequenceExpression[16,29]
      expressions[0]: UpdateExpression[16,23] operator="++"
        argument: Identifier[16,21] name="count"
      expressions[1]: Literal[24,29] value=false raw="false"
    consequent: BlockStatement[31,58]
      body: IfStatement[32,57]
        test: Identifier[35,40] name="count"
        consequent: VariableDeclaration[41,57] kind="var"
          declarations: VariableDeclarator[45,57]
            id: Identifier[45,51] name="ignore"
            init: CallExpression[52,57]
              callee: Identifier[52,55] name="bad"
  body[2]: ExpressionStatement[58,91]
    expression: CallExpression[58,90]
      callee: MemberExpression[58,69]
        object: Identifier[58,65] name="console"
        property: Identifier[66,69] name="log"
      arguments[0]: Identifier[70,75] name="count"
      arguments[1]: UnaryExpression[76,89] prefix operator="typeof"
        argument: Identifier[83,89] name="ignore"
```

## prints {"mode":"beautify"}: code

```
var count = 0;
if (count++, false) {
  if (count) var ignore = bad();
}
console.log(count, typeof ignore);
```

## prints {"mode":"minify"}: code

```
var count=0;if(count++,false){if(count)var ignore=bad()}console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var count=0,ignore;count++;console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"ecma":2020}: code

```
var count=0,ignore;count++;console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script","ecma":2020}: code

```
var count=0,ignore;count++,console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script","ecma":2020}: code

```
var count=0,ignore;count++,console.log(count,typeof ignore);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module","ecma":2020}: code

```
console.log(1,`undefined`);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","ecma":2020}: code

```
console.log(1,`undefined`);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programUpdates"}}: code

```
console.log(1,"undefined");
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programUpdates"}}: check

```
throws: A held carrier changed: 17 first
```

## prints {"mode":"copy"}: code

```
var count=0;if((count++,false)){if(count)var ignore=bad()}console.log(count,typeof ignore);

```
