## tokenizes: tokens

```
var[0,3] name[4,12] =[13,14] name[15,21] .[21,22] name[22,31] .[31,32] name[32,39] ;[39,40] try[41,44] {[45,46] name[48,54] .[54,55] name[55,64] .[64,65] name[65,72] =[73,74] function[75,83] ([84,85] )[85,86] {[87,88] return[89,95] string[96,104|97,103]="custom" ;[104,105] }[106,107] ;[107,108] name[110,117] .[117,118] name[118,121] ([121,122] ([122,123] num[123,127] )[127,128] .[128,129] name[129,136] ([136,137] +/-[137,138] num[138,139] )[139,140] )[140,141] ;[141,142] name[144,151] .[151,152] name[152,155] ([155,156] string[156,175|157,174]="after-replacement" )[175,176] ;[176,177] }[178,179] finally[180,187] {[188,189] name[190,196] .[196,197] name[197,206] .[206,207] name[207,214] =[215,216] name[217,225] ;[225,226] }[227,228] end=229
```

## parses: tree

```
Program[0,229] sourceType="module"
  body[0]: VariableDeclaration[0,40] kind="var"
    declarations: VariableDeclarator[4,39]
      id: Identifier[4,12] name="original"
      init: MemberExpression[15,39]
        object: MemberExpression[15,31]
          object: Identifier[15,21] name="Number"
          property: Identifier[22,31] name="prototype"
        property: Identifier[32,39] name="toFixed"
  body[1]: TryStatement[41,228]
    block: BlockStatement[45,179]
      body[0]: ExpressionStatement[48,108]
        expression: AssignmentExpression[48,107] operator="="
          left: MemberExpression[48,72]
            object: MemberExpression[48,64]
              object: Identifier[48,54] name="Number"
              property: Identifier[55,64] name="prototype"
            property: Identifier[65,72] name="toFixed"
          right: FunctionExpression[75,107]
            body: BlockStatement[87,107]
              body: ReturnStatement[89,105]
                argument: Literal[96,104] value="custom" raw="\"custom\""
      body[1]: ExpressionStatement[110,142]
        expression: CallExpression[110,141]
          callee: MemberExpression[110,121]
            object: Identifier[110,117] name="console"
            property: Identifier[118,121] name="log"
          arguments: CallExpression[122,140]
            callee: MemberExpression[122,136]
              object: Literal[123,127] value=1.23 raw="1.23"
              property: Identifier[129,136] name="toFixed"
            arguments: UnaryExpression[137,139] prefix operator="-"
              argument: Literal[138,139] value=1 raw="1"
      body[2]: ExpressionStatement[144,177]
        expression: CallExpression[144,176]
          callee: MemberExpression[144,155]
            object: Identifier[144,151] name="console"
            property: Identifier[152,155] name="log"
          arguments: Literal[156,175] value="after-replacement" raw="\"after-replacement\""
    finalizer: BlockStatement[188,228]
      body: ExpressionStatement[190,226]
        expression: AssignmentExpression[190,225] operator="="
          left: MemberExpression[190,214]
            object: MemberExpression[190,206]
              object: Identifier[190,196] name="Number"
              property: Identifier[197,206] name="prototype"
            property: Identifier[207,214] name="toFixed"
          right: Identifier[217,225] name="original"
```

## prints {"mode":"beautify"}: code

```
var original = Number.prototype.toFixed;
try {
  Number.prototype.toFixed = function () {
    return "custom";
  };
  console.log(1.23.toFixed(-1));
  console.log("after-replacement");
} finally {
  Number.prototype.toFixed = original;
}
```

## prints {"mode":"minify"}: code

```
var original=Number.prototype.toFixed;try{Number.prototype.toFixed=function(){return"custom"};console.log(1.23.toFixed(-1));console.log("after-replacement")}finally{Number.prototype.toFixed=original}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"ecma":2020}: code

```
var original=Number.prototype.toFixed;try{Number.prototype.toFixed=function(){return`custom`},console.log(1.23.toFixed(-1)),console.log(`after-replacement`)}finally{Number.prototype.toFixed=original}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"ecma":2020}: code

```
var original=Number.prototype.toFixed;try{Number.prototype.toFixed=function(){return`custom`},console.log(1.23.toFixed(-1)),console.log(`after-replacement`)}finally{Number.prototype.toFixed=original}
```

## prints {"mode":"copy"}: code

```
var original = Number.prototype.toFixed;
try {
 Number.prototype.toFixed = function () { return "custom"; };
 console.log((1.23).toFixed(-1));
 console.log("after-replacement");
} finally { Number.prototype.toFixed = original; }

```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
var original=Number.prototype.toFixed;try{Number.prototype.toFixed=function(){return"custom"},console.log(1.23.toFixed(-1)),console.log("after-replacement")}finally{Number.prototype.toFixed=original}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":false},"mangle":true,"module":true,"sourceType":"module"}: code

```
var o=Number.prototype.toFixed;try{Number.prototype.toFixed=function(){return"custom"},console.log(1.23.toFixed(-1)),console.log("after-replacement")}finally{Number.prototype.toFixed=o}
```
