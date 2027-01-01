## tokenizes: tokens

```
comment[0,77|2,77|0,2]// comment[78,117|80,117|78,80]// var[118,121] name[122,126] =[127,128] num[129,130] ;[130,131] name[132,138] .[138,139] name[139,153] ([153,154] name[154,160] .[160,161] name[161,170] ,[170,171] string[172,175|173,174]="x" ,[175,176] {[177,178] name[180,183] ([183,184] )[184,185] {[186,187] name[190,194] ++/--[194,196] ;[196,197] }[199,200] ,[200,201] name[203,215] :[215,216] true[217,221] }[222,223] )[223,224] ;[224,225] ([226,227] {[227,228] }[228,229] )[229,230] .[230,231] name[231,232] =[233,234] num[235,236] ;[236,237] ([238,239] function[239,247] ([248,249] )[249,250] {[251,252] }[252,253] )[253,254] .[254,255] name[255,256] =[257,258] num[259,260] ;[260,261] name[262,269] .[269,270] name[270,273] ([273,274] name[274,278] )[278,279] ;[279,280] delete[281,287] name[288,294] .[294,295] name[295,304] .[304,305] name[305,306] ;[306,307] end=308
```

## parses: tree

```
Program[0,308] sourceType="module"
  body[0]: VariableDeclaration[118,131] kind="var"
    declarations: VariableDeclarator[122,130]
      id: Identifier[122,126] name="hits"
      init: Literal[129,130] value=0 raw="0"
  body[1]: ExpressionStatement[132,225]
    expression: CallExpression[132,224]
      callee: MemberExpression[132,153]
        object: Identifier[132,138] name="Object"
        property: Identifier[139,153] name="defineProperty"
      arguments[0]: MemberExpression[154,170]
        object: Identifier[154,160] name="Object"
        property: Identifier[161,170] name="prototype"
      arguments[1]: Literal[172,175] value="x" raw="\"x\""
      arguments[2]: ObjectExpression[177,223]
        properties[0]: Property[180,200] method kind="init"
          key: Identifier[180,183] name="set"
          value: FunctionExpression[183,200]
            body: BlockStatement[186,200]
              body: ExpressionStatement[190,197]
                expression: UpdateExpression[190,196] operator="++"
                  argument: Identifier[190,194] name="hits"
        properties[1]: Property[203,221] kind="init"
          key: Identifier[203,215] name="configurable"
          value: Literal[217,221] value=true raw="true"
  body[2]: ExpressionStatement[226,237]
    expression: AssignmentExpression[226,236] operator="="
      left: MemberExpression[226,232]
        object: ObjectExpression[227,229]
        property: Identifier[231,232] name="x"
      right: Literal[235,236] value=1 raw="1"
  body[3]: ExpressionStatement[238,261]
    expression: AssignmentExpression[238,260] operator="="
      left: MemberExpression[238,256]
        object: FunctionExpression[239,253]
          body: BlockStatement[251,253]
        property: Identifier[255,256] name="x"
      right: Literal[259,260] value=2 raw="2"
  body[4]: ExpressionStatement[262,280]
    expression: CallExpression[262,279]
      callee: MemberExpression[262,273]
        object: Identifier[262,269] name="console"
        property: Identifier[270,273] name="log"
      arguments: Identifier[274,278] name="hits"
  body[5]: ExpressionStatement[281,307]
    expression: UnaryExpression[281,306] prefix operator="delete"
      argument: MemberExpression[288,306]
        object: MemberExpression[288,304]
          object: Identifier[288,294] name="Object"
          property: Identifier[295,304] name="prototype"
        property: Identifier[305,306] name="x"
```

## prints {"mode":"beautify"}: code

```
var hits = 0;
Object.defineProperty(
  Object.prototype,
  "x",
  {
    set() {
      hits++;
    },
    configurable: true,
  }
);
({}).x = 1;
(function () {}).x = 2;
console.log(hits);
delete Object.prototype.x;
```

## prints {"mode":"minify"}: code

```
var hits=0;Object.defineProperty(Object.prototype,"x",{set(){hits++},configurable:true});({}).x=1;(function(){}).x=2;console.log(hits);delete Object.prototype.x;
```

## prints {"mode":"minify","compress":{"toplevel":true,"passes":2},"mangle":{"toplevel":true}}: code

```
var e=0;Object.defineProperty(Object.prototype,"x",{set(){e++},configurable:!0}),{}.x=1,function(){}.x=2,console.log(e),delete Object.prototype.x;
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var hits=0;Object.defineProperty(Object.prototype,"x",{set(){hits++},configurable:!0}),{}.x=1,function(){}.x=2,console.log(hits),delete Object.prototype.x;
```

## prints {"mode":"minify","compress":{"toplevel":true,"inline":false},"mangle":false}: code

```
var hits=0;Object.defineProperty(Object.prototype,"x",{set(){hits++},configurable:!0}),{}.x=1,function(){}.x=2,console.log(hits),delete Object.prototype.x;
```

## prints {"mode":"copy"}: code

```
// A setter the program itself puts on `Object.prototype` runs for a store on
// a fresh literal, so the store stays.
var hits = 0;
Object.defineProperty(Object.prototype, "x", {
	set() {
		hits++;
	},
	configurable: true
});
({}).x = 1;
(function () {}).x = 2;
console.log(hits);
delete Object.prototype.x;

```
