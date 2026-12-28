## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] +/-[11,12] ([12,13] num[13,14] ,[14,15] delete[16,22] ([23,24] name[24,25] =[26,27] num[28,29] )[29,30] )[30,31] ;[31,32] !/~[33,34] ([34,35] num[35,36] ,[36,37] delete[38,44] ([45,46] name[46,47] _=[48,50] num[51,52] )[52,53] )[53,54] ;[54,55] name[56,63] .[63,64] name[64,67] ([67,68] name[68,69] )[69,70] ;[70,71] end=72
```

## parses: tree

```
Program[0,72] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="a"
      init: Literal[8,9] value=1 raw="1"
  body[1]: ExpressionStatement[11,32]
    expression: UnaryExpression[11,31] prefix operator="+"
      argument: SequenceExpression[13,30]
        expressions[0]: Literal[13,14] value=0 raw="0"
        expressions[1]: UnaryExpression[16,30] prefix operator="delete"
          argument: AssignmentExpression[24,29] operator="="
            left: Identifier[24,25] name="a"
            right: Literal[28,29] value=2 raw="2"
  body[2]: ExpressionStatement[33,55]
    expression: UnaryExpression[33,54] prefix operator="~"
      argument: SequenceExpression[35,53]
        expressions[0]: Literal[35,36] value=0 raw="0"
        expressions[1]: UnaryExpression[38,53] prefix operator="delete"
          argument: AssignmentExpression[46,52] operator="+="
            left: Identifier[46,47] name="a"
            right: Literal[51,52] value=3 raw="3"
  body[3]: ExpressionStatement[56,71]
    expression: CallExpression[56,70]
      callee: MemberExpression[56,67]
        object: Identifier[56,63] name="console"
        property: Identifier[64,67] name="log"
      arguments: Identifier[68,69] name="a"
```

## prints {"mode":"beautify"}: code

```
var a = 1;
+(0, delete (a = 2));
~(0, delete (a += 3));
console.log(a);
```

## prints {"mode":"minify"}: code

```
var a=1;+(0,delete(a=2));~(0,delete(a+=3));console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var a=1;a=2,+!0,a+=3,~!0,console.log(a);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var a=1;a=2,+!0,a+=3,~!0,console.log(a);
```

## prints {"mode":"copy"}: code

```
var a = 1;
+(0, delete (a = 2));
~(0, delete (a += 3));
console.log(a);

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programUnaryEffects"}}: code

```
console.log(5);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"programUnaryEffects"}}: check

```
{"profiles":76,"actualScript":4,"actualModule":72,"actualCommonJS":0,"actualEventHandler":0,"maps":380,"sharedIR":1,"engineProfiles":4,"recovered":true}
```
