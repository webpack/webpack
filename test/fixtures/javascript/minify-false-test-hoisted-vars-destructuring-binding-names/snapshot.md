## tokenizes: tokens

```
var[0,3] name[4,10] =[10,11] [[11,12] ][12,13] ;[13,14] if[14,16] ([16,17] ([17,18] name[18,24] .[24,25] name[25,29] ([29,30] string[30,36|31,35]="test" )[36,37] ,[37,38] false[38,43] )[43,44] )[44,45] {[45,46] if[46,48] ([48,49] name[49,56] ([56,57] )[57,58] )[58,59] {[59,60] var[60,63] {[63,64] name[64,65] ,[65,66] name[66,67] :[67,68] name[68,69] }[69,70] =[70,71] name[71,74] ([74,75] )[75,76] }[76,77] }[77,78] name[78,85] .[85,86] name[86,89] ([89,90] typeof[90,96] name[97,98] ,[98,99] typeof[99,105] name[106,107] ,[107,108] name[108,114] .[114,115] name[115,119] ([119,120] string[120,123|121,122]="|" )[123,124] )[124,125] ;[125,126] end=127
```

## parses: tree

```
Program[0,127] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,10] name="events"
      init: ArrayExpression[11,13]
  body[1]: IfStatement[14,78]
    test: SequenceExpression[18,43]
      expressions[0]: CallExpression[18,37]
        callee: MemberExpression[18,29]
          object: Identifier[18,24] name="events"
          property: Identifier[25,29] name="push"
        arguments: Literal[30,36] value="test" raw="\"test\""
      expressions[1]: Literal[38,43] value=false raw="false"
    consequent: BlockStatement[45,78]
      body: IfStatement[46,77]
        test: CallExpression[49,58]
          callee: Identifier[49,56] name="unknown"
        consequent: BlockStatement[59,77]
          body: VariableDeclaration[60,76] kind="var"
            declarations: VariableDeclarator[63,76]
              id: ObjectPattern[63,70]
                properties[0]: Property[64,65] shorthand kind="init"
                  key: Identifier[64,65] name="a"
                  value: Identifier[64,65] name="a"
                properties[1]: Property[66,69] kind="init"
                  key: Identifier[66,67] name="b"
                  value: Identifier[68,69] name="c"
              init: CallExpression[71,76]
                callee: Identifier[71,74] name="bad"
  body[2]: ExpressionStatement[78,126]
    expression: CallExpression[78,125]
      callee: MemberExpression[78,89]
        object: Identifier[78,85] name="console"
        property: Identifier[86,89] name="log"
      arguments[0]: UnaryExpression[90,98] prefix operator="typeof"
        argument: Identifier[97,98] name="a"
      arguments[1]: UnaryExpression[99,107] prefix operator="typeof"
        argument: Identifier[106,107] name="c"
      arguments[2]: CallExpression[108,124]
        callee: MemberExpression[108,119]
          object: Identifier[108,114] name="events"
          property: Identifier[115,119] name="join"
        arguments: Literal[120,123] value="|" raw="\"|\""
```

## prints {"mode":"beautify"}: code

```
var events = [];
if (events.push("test"), false) {
  if (unknown()) {
    var { a, b: c } = bad();
  }
}
console.log(typeof a, typeof c, events.join("|"));
```

## prints {"mode":"minify"}: code

```
var events=[];if(events.push("test"),false){if(unknown()){var{a,b:c}=bad()}}console.log(typeof a,typeof c,events.join("|"));
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"conditionals":true,"side_effects":true,"dead_code":true},"mangle":false,"module":false,"ecma":2020,"sourceType":"script"}: code

```
var events=[];if(events.push(`test`),0)var a,c;console.log(typeof a,typeof c,events.join(`|`));
```

## prints {"mode":"copy"}: code

```
var events=[];if((events.push("test"),false)){if(unknown()){var{a,b:c}=bad()}}console.log(typeof a,typeof c,events.join("|"));

```

## prints {"mode":"minify","sourceType":"script","module":false,"compress":{},"mangle":false}: code

```
var events=[];if(events.push("test"),0)var a,c;console.log(typeof a,typeof c,events.join("|"));
```

## prints {"mode":"minify","sourceType":"module","module":false,"compress":{},"mangle":true}: code

```
var e=[];if(e.push("test"),0)var n,o;console.log(typeof n,typeof o,e.join("|"));
```
