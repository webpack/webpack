## tokenizes: tokens

```
name[0,3] .[3,4] name[4,5] =[6,7] new[8,11] ([12,13] function[13,21] ([22,23] )[23,24] {[25,26] name[27,31] ([31,32] string[32,59|33,58]="this.n = arguments.length" )[59,60] ;[60,61] }[62,63] )[63,64] ([64,65] num[65,66] ,[66,67] num[68,69] )[69,70] ;[70,71] name[72,75] .[75,76] name[76,77] =[78,79] new[80,83] ([84,85] class[85,90] {[91,92] name[93,104] ([104,105] )[105,106] {[107,108] name[109,113] ([113,114] string[114,141|115,140]="this.n = arguments.length" )[141,142] ;[142,143] }[144,145] }[146,147] )[147,148] ([148,149] num[149,150] ,[150,151] num[152,153] )[153,154] ;[154,155] end=156
```

## parses: tree

```
Program[0,156] sourceType="module"
  body[0]: ExpressionStatement[0,71]
    expression: AssignmentExpression[0,70] operator="="
      left: MemberExpression[0,5]
        object: Identifier[0,3] name="out"
        property: Identifier[4,5] name="t"
      right: NewExpression[8,70]
        callee: FunctionExpression[13,63]
          body: BlockStatement[25,63]
            body: ExpressionStatement[27,61]
              expression: CallExpression[27,60]
                callee: Identifier[27,31] name="eval"
                arguments: Literal[32,59] value="this.n = arguments.length" raw="\"this.n = arguments.length\""
        arguments[0]: Literal[65,66] value=1 raw="1"
        arguments[1]: Literal[68,69] value=2 raw="2"
  body[1]: ExpressionStatement[72,155]
    expression: AssignmentExpression[72,154] operator="="
      left: MemberExpression[72,77]
        object: Identifier[72,75] name="out"
        property: Identifier[76,77] name="c"
      right: NewExpression[80,154]
        callee: ClassExpression[85,147]
          body: ClassBody[91,147]
            body: MethodDefinition[93,145] kind="constructor"
              key: Identifier[93,104] name="constructor"
              value: FunctionExpression[104,145]
                body: BlockStatement[107,145]
                  body: ExpressionStatement[109,143]
                    expression: CallExpression[109,142]
                      callee: Identifier[109,113] name="eval"
                      arguments: Literal[114,141] value="this.n = arguments.length" raw="\"this.n = arguments.length\""
        arguments[0]: Literal[149,150] value=1 raw="1"
        arguments[1]: Literal[152,153] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
out.t =
  new function () {
    eval("this.n = arguments.length");
  }(1, 2);
out.c =
  new class {
    constructor() {
      eval("this.n = arguments.length");
    }
  }(1, 2);
```

## prints {"mode":"minify"}: code

```
out.t=new function(){eval("this.n = arguments.length")}(1,2);out.c=new class{constructor(){eval("this.n = arguments.length")}}(1,2);
```

## prints {"mode":"minify","compress":{"ecma":2020,"toplevel":true},"ecma":2020,"mangle":false}: code

```
out.t=new function(){eval(`this.n = arguments.length`)}(1,2),out.c=new class{constructor(){eval(`this.n = arguments.length`)}}(1,2);
```

## prints {"mode":"copy"}: code

```
out.t = new (function () { eval("this.n = arguments.length"); })(1, 2);
out.c = new (class { constructor() { eval("this.n = arguments.length"); } })(1, 2);

```
