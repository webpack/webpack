## tokenizes: tokens

```
function[0,8] name[9,12] ([12,13] name[13,14] )[14,15] {[16,17] if[19,21] ([22,23] delete[23,29] ([30,31] name[31,32] _=[33,35] num[36,37] )[37,38] )[38,39] ;[39,40] else[42,46] name[47,54] .[54,55] name[55,58] ([58,59] string[59,66|60,65]="never" )[66,67] ;[67,68] name[70,77] .[77,78] name[78,81] ([81,82] name[82,83] )[83,84] ;[84,85] }[86,87] name[88,91] ([91,92] num[92,93] )[93,94] ;[94,95] end=96
```

## parses: tree

```
Program[0,96] sourceType="module"
  body[0]: FunctionDeclaration[0,87]
    id: Identifier[9,12] name="run"
    params: Identifier[13,14] name="a"
    body: BlockStatement[16,87]
      body[0]: IfStatement[19,68]
        test: UnaryExpression[23,38] prefix operator="delete"
          argument: AssignmentExpression[31,37] operator="+="
            left: Identifier[31,32] name="a"
            right: Literal[36,37] value=1 raw="1"
        consequent: EmptyStatement[39,40]
        alternate: ExpressionStatement[47,68]
          expression: CallExpression[47,67]
            callee: MemberExpression[47,58]
              object: Identifier[47,54] name="console"
              property: Identifier[55,58] name="log"
            arguments: Literal[59,66] value="never" raw="\"never\""
      body[1]: ExpressionStatement[70,85]
        expression: CallExpression[70,84]
          callee: MemberExpression[70,81]
            object: Identifier[70,77] name="console"
            property: Identifier[78,81] name="log"
          arguments: Identifier[82,83] name="a"
  body[1]: ExpressionStatement[88,95]
    expression: CallExpression[88,94]
      callee: Identifier[88,91] name="run"
      arguments: Literal[92,93] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function run(a) {
  if (delete (a += 1)) ; else console.log("never");
  console.log(a);
}
run(1);
```

## prints {"mode":"minify"}: code

```
function run(a){if(delete(a+=1));else console.log("never");console.log(a)}run(1);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function run(e){e+=1,console.log(e)}run(1);
```

## prints {"mode":"copy"}: code

```
function run(a) {
	if (delete (a += 1));
	else console.log("never");
	console.log(a);
}
run(1);

```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"deleteAssignmentEffects"}}: code

```
console.log(2);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true,"check":{"fixture":"deleteAssignmentEffects"}}: check

```
{"profiles":109,"actualScript":44,"actualModule":63,"actualCommonJS":1,"actualEventHandler":1,"maps":545,"sharedIR":1,"engineProfiles":16,"recovered":true}
```
