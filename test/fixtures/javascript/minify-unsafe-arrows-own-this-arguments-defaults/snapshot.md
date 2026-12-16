## tokenizes: tokens

```
var[0,3] name[4,5] =[5,6] {[6,7] name[7,8] :[8,9] num[9,10] ,[10,11] name[11,12] :[12,13] function[13,21] ([21,22] name[22,23] )[23,24] {[24,25] return[25,31] [[31,32] this[32,36] .[36,37] name[37,38] ,[38,39] name[39,48] [[48,49] num[49,50] ][50,51] ,[51,52] ([52,53] ([53,54] )[54,55] =>[55,57] this[57,61] .[61,62] name[62,63] )[63,64] ([64,65] )[65,66] ][66,67] }[67,68] ,[68,69] name[69,70] :[70,71] function[71,79] ([79,80] name[80,81] =[81,82] this[82,86] .[86,87] name[87,88] )[88,89] {[89,90] return[90,96] name[97,98] }[98,99] }[99,100] ;[100,101] name[101,108] .[108,109] name[109,112] ([112,113] name[113,117] .[117,118] name[118,127] ([127,128] name[128,129] .[129,130] name[130,131] ([131,132] num[132,133] )[133,134] )[134,135] ,[135,136] name[136,137] .[137,138] name[138,139] ([139,140] )[140,141] )[141,142] end=143
```

## parses: tree

```
Program[0,143] sourceType="module"
  body[0]: VariableDeclaration[0,101] kind="var"
    declarations: VariableDeclarator[4,100]
      id: Identifier[4,5] name="h"
      init: ObjectExpression[6,100]
        properties[0]: Property[7,10] kind="init"
          key: Identifier[7,8] name="x"
          value: Literal[9,10] value=3 raw="3"
        properties[1]: Property[11,68] kind="init"
          key: Identifier[11,12] name="f"
          value: FunctionExpression[13,68]
            params: Identifier[22,23] name="v"
            body: BlockStatement[24,68]
              body: ReturnStatement[25,67]
                argument: ArrayExpression[31,67]
                  elements[0]: MemberExpression[32,38]
                    object: ThisExpression[32,36]
                    property: Identifier[37,38] name="x"
                  elements[1]: MemberExpression[39,51] computed
                    object: Identifier[39,48] name="arguments"
                    property: Literal[49,50] value=0 raw="0"
                  elements[2]: CallExpression[52,66]
                    callee: ArrowFunctionExpression[53,63] expression
                      body: MemberExpression[57,63]
                        object: ThisExpression[57,61]
                        property: Identifier[62,63] name="x"
        properties[2]: Property[69,99] kind="init"
          key: Identifier[69,70] name="g"
          value: FunctionExpression[71,99]
            params: AssignmentPattern[80,88]
              left: Identifier[80,81] name="v"
              right: MemberExpression[82,88]
                object: ThisExpression[82,86]
                property: Identifier[87,88] name="x"
            body: BlockStatement[89,99]
              body: ReturnStatement[90,98]
                argument: Identifier[97,98] name="v"
  body[1]: ExpressionStatement[101,142]
    expression: CallExpression[101,142]
      callee: MemberExpression[101,112]
        object: Identifier[101,108] name="console"
        property: Identifier[109,112] name="log"
      arguments[0]: CallExpression[113,135]
        callee: MemberExpression[113,127]
          object: Identifier[113,117] name="JSON"
          property: Identifier[118,127] name="stringify"
        arguments: CallExpression[128,134]
          callee: MemberExpression[128,131]
            object: Identifier[128,129] name="h"
            property: Identifier[130,131] name="f"
          arguments: Literal[132,133] value=7 raw="7"
      arguments[1]: CallExpression[136,141]
        callee: MemberExpression[136,139]
          object: Identifier[136,137] name="h"
          property: Identifier[138,139] name="g"
```

## prints {"mode":"beautify"}: code

```
var h =
  {
    x: 3,
    f: function(v) {
      return [this.x, arguments[0], (() => this.x)()];
    },
    g: function(v = this.x) {
      return v;
    }
  };
console.log(JSON.stringify(h.f(7)), h.g());
```

## prints {"mode":"minify"}: code

```
var h={x:3,f:function(v){return[this.x,arguments[0],(()=>this.x)()]},g:function(v=this.x){return v}};console.log(JSON.stringify(h.f(7)),h.g());
```

## prints {"mode":"minify","module":false,"ecma":2020,"mangle":false,"compress":{"defaults":false,"unsafe_arrows":true}}: code

```
var h={x:3,f:function(v){return[this.x,arguments[0],this.x]},g:function(v=this.x){return v}};console.log(JSON.stringify(h.f(7)),h.g());
```

## prints {"mode":"copy"}: code

```
var h={x:3,f:function(v){return[this.x,arguments[0],(()=>this.x)()]},g:function(v=this.x){return v}};console.log(JSON.stringify(h.f(7)),h.g())

```
