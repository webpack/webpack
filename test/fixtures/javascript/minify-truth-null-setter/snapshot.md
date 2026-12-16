## tokenizes: tokens

```
var[0,3] name[4,8] =[8,9] [[9,10] ][10,11] ,[11,12] name[12,18] =[18,19] {[19,20] name[20,23] name[24,29] ([29,30] )[30,31] {[31,32] name[32,36] .[36,37] name[37,41] ([41,42] string[42,47|43,46]="get" )[47,48] ;[48,49] return[49,55] num[56,57] }[57,58] ,[58,59] name[59,62] name[63,68] ([68,69] name[69,70] )[70,71] {[71,72] name[72,76] .[76,77] name[77,81] ([81,82] string[82,88|83,87]="set:" +/-[88,89] name[89,90] )[90,91] }[91,92] }[92,93] ;[93,94] if[94,96] ([96,97] false[97,102] ?[102,103] null[103,107] :[107,108] name[108,114] .[114,115] name[115,120] _=[120,122] num[122,123] )[123,124] name[124,128] .[128,129] name[129,133] ([133,134] string[134,140|135,139]="body" )[140,141] ;[141,142] name[142,149] .[149,150] name[150,153] ([153,154] name[154,158] .[158,159] name[159,168] ([168,169] name[169,173] )[173,174] )[174,175] ;[175,176] end=177
```

## parses: tree

```
Program[0,177] sourceType="module"
  body[0]: VariableDeclaration[0,94] kind="var"
    declarations[0]: VariableDeclarator[4,11]
      id: Identifier[4,8] name="seen"
      init: ArrayExpression[9,11]
    declarations[1]: VariableDeclarator[12,93]
      id: Identifier[12,18] name="object"
      init: ObjectExpression[19,93]
        properties[0]: Property[20,58] kind="get"
          key: Identifier[24,29] name="value"
          value: FunctionExpression[29,58]
            body: BlockStatement[31,58]
              body[0]: ExpressionStatement[32,49]
                expression: CallExpression[32,48]
                  callee: MemberExpression[32,41]
                    object: Identifier[32,36] name="seen"
                    property: Identifier[37,41] name="push"
                  arguments: Literal[42,47] value="get" raw="\"get\""
              body[1]: ReturnStatement[49,57]
                argument: Literal[56,57] value=2 raw="2"
        properties[1]: Property[59,92] kind="set"
          key: Identifier[63,68] name="value"
          value: FunctionExpression[68,92]
            params: Identifier[69,70] name="v"
            body: BlockStatement[71,92]
              body: ExpressionStatement[72,91]
                expression: CallExpression[72,91]
                  callee: MemberExpression[72,81]
                    object: Identifier[72,76] name="seen"
                    property: Identifier[77,81] name="push"
                  arguments: BinaryExpression[82,90] operator="+"
                    left: Literal[82,88] value="set:" raw="\"set:\""
                    right: Identifier[89,90] name="v"
  body[1]: IfStatement[94,142]
    test: ConditionalExpression[97,123]
      test: Literal[97,102] value=false raw="false"
      consequent: Literal[103,107] raw="null"
      alternate: AssignmentExpression[108,123] operator="+="
        left: MemberExpression[108,120]
          object: Identifier[108,114] name="object"
          property: Identifier[115,120] name="value"
        right: Literal[122,123] value=3 raw="3"
    consequent: ExpressionStatement[124,142]
      expression: CallExpression[124,141]
        callee: MemberExpression[124,133]
          object: Identifier[124,128] name="seen"
          property: Identifier[129,133] name="push"
        arguments: Literal[134,140] value="body" raw="\"body\""
  body[2]: ExpressionStatement[142,176]
    expression: CallExpression[142,175]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: CallExpression[154,174]
        callee: MemberExpression[154,168]
          object: Identifier[154,158] name="JSON"
          property: Identifier[159,168] name="stringify"
        arguments: Identifier[169,173] name="seen"
```

## prints {"mode":"beautify"}: code

```
var seen = [],
object =
  {
    get value() {
      seen.push("get");
      return 2;
    },
    set value(v) {
      seen.push("set:" + v);
    }
  };
if (false ? null : object.value += 3) seen.push("body");
console.log(JSON.stringify(seen));
```

## prints {"mode":"minify"}: code

```
var seen=[],object={get value(){seen.push("get");return 2},set value(v){seen.push("set:"+v)}};if(false?null:object.value+=3)seen.push("body");console.log(JSON.stringify(seen));
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"ecma":2020}: code

```
var seen=[],object={get value(){return seen.push(`get`),2},set value(v){seen.push(`set:`+v)}};if(object.value+=3)seen.push(`body`);console.log(JSON.stringify(seen));
```

## prints {"mode":"copy"}: code

```
var seen=[],object={get value(){seen.push("get");return 2},set value(v){seen.push("set:"+v)}};if(false?null:object.value+=3)seen.push("body");console.log(JSON.stringify(seen));

```
