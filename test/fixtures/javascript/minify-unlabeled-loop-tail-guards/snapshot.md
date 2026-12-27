## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] name[14,15] :[15,16] name[16,17] :[17,18] for[18,21] ([21,22] var[22,25] name[26,31] =[31,32] num[32,33] ;[33,34] ([34,35] name[35,41] .[41,42] name[42,46] ([46,47] string[47,53|48,52]="test" +/-[53,54] name[54,59] )[59,60] ,[60,61] name[61,66] </>/<=/>=[66,67] num[67,68] )[68,69] ;[69,70] name[70,76] .[76,77] name[77,81] ([81,82] string[82,90|83,89]="update" +/-[90,91] name[91,96] ++/--[96,98] )[98,99] )[99,100] {[100,101] continue[101,109] name[110,111] }[111,112] name[112,119] .[119,120] name[120,123] ([123,124] name[124,130] .[130,131] name[131,135] ([135,136] )[136,137] )[137,138] ;[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: LabeledStatement[14,112]
    label: Identifier[14,15] name="a"
    body: LabeledStatement[16,112]
      label: Identifier[16,17] name="b"
      body: ForStatement[18,112]
        init: VariableDeclaration[22,33] kind="var"
          declarations: VariableDeclarator[26,33]
            id: Identifier[26,31] name="index"
            init: Literal[32,33] value=0 raw="0"
        test: SequenceExpression[35,68]
          expressions[0]: CallExpression[35,60]
            callee: MemberExpression[35,46]
              object: Identifier[35,41] name="events"
              property: Identifier[42,46] name="push"
            arguments: BinaryExpression[47,59] operator="+"
              left: Literal[47,53] value="test" raw="\"test\""
              right: Identifier[54,59] name="index"
          expressions[1]: BinaryExpression[61,68] operator="<"
            left: Identifier[61,66] name="index"
            right: Literal[67,68] value=3 raw="3"
        update: CallExpression[70,99]
          callee: MemberExpression[70,81]
            object: Identifier[70,76] name="events"
            property: Identifier[77,81] name="push"
          arguments: BinaryExpression[82,98] operator="+"
            left: Literal[82,90] value="update" raw="\"update\""
            right: UpdateExpression[91,98] operator="++"
              argument: Identifier[91,96] name="index"
        body: BlockStatement[100,112]
          body: ContinueStatement[101,111]
            label: Identifier[110,111] name="a"
  body[2]: ExpressionStatement[112,139]
    expression: CallExpression[112,138]
      callee: MemberExpression[112,123]
        object: Identifier[112,119] name="console"
        property: Identifier[120,123] name="log"
      arguments: CallExpression[124,137]
        callee: MemberExpression[124,135]
          object: Identifier[124,130] name="events"
          property: Identifier[131,135] name="join"
```

## prints {"mode":"beautify"}: code

```
var events = [];
a: b: for (
  var index = 0; events.push("test" + index), index < 3; events.push(
    "update" + index++
  )
) {
  continue a;
}
console.log(events.join());
```

## prints {"mode":"minify"}: code

```
var events=[];a:b:for(var index=0;events.push("test"+index),index<3;events.push("update"+index++)){continue a}console.log(events.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"loopTails"}}: code

```
for(var e=[],n=0;e.push("test"+n),n<3;e.push("update"+n++));console.log(e.join());
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"loopTails"}}: check

```
{"profiles":88,"actualScript":44,"actualModule":44,"recovered":true}
```

## prints {"mode":"copy"}: code

```
var events=[];a:b:for(var index=0;(events.push("test"+index),index<3);events.push("update"+index++)){continue a}console.log(events.join());

```
