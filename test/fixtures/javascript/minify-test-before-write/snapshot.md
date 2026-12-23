## tokenizes: tokens

```
var[0,3] name[4,5] ,[5,6] name[7,11] ;[11,12] function[13,21] name[22,27] ([27,28] )[28,29] {[30,31] name[33,40] .[40,41] name[41,44] ([44,45] name[45,46] )[46,47] ;[47,48] return[50,56] false[57,62] ;[62,63] }[64,65] name[66,67] =[68,69] name[70,75] ([75,76] )[76,77] ?[78,79] num[80,82] :[83,84] num[85,87] +/-[88,89] num[90,92] ;[92,93] name[94,95] =[96,97] name[98,102] ?[103,104] string[105,111|106,110]="same" :[112,113] name[114,119] ([119,120] )[120,121] ?[122,123] string[124,128|125,127]="sa" +/-[129,130] string[131,135|132,134]="me" :[136,137] string[138,144|139,143]="same" ;[144,145] name[146,153] .[153,154] name[154,157] ([157,158] name[158,159] )[159,160] ;[160,161] var[162,165] name[166,172] =[173,174] {[175,176] }[176,177] ;[177,178] name[179,185] .[185,186] name[186,191] =[192,193] name[194,199] ([199,200] )[200,201] ?[202,203] num[204,205] :[206,207] num[208,209] ;[209,210] name[211,218] .[218,219] name[219,222] ([222,223] name[223,229] .[229,230] name[230,235] )[235,236] ;[236,237] end=238
```

## parses: tree

```
Program[0,238] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations[0]: VariableDeclarator[4,5]
      id: Identifier[4,5] name="x"
    declarations[1]: VariableDeclarator[7,11]
      id: Identifier[7,11] name="flag"
  body[1]: FunctionDeclaration[13,65]
    id: Identifier[22,27] name="check"
    body: BlockStatement[30,65]
      body[0]: ExpressionStatement[33,48]
        expression: CallExpression[33,47]
          callee: MemberExpression[33,44]
            object: Identifier[33,40] name="console"
            property: Identifier[41,44] name="log"
          arguments: Identifier[45,46] name="x"
      body[1]: ReturnStatement[50,63]
        argument: Literal[57,62] value=false raw="false"
  body[2]: ExpressionStatement[66,93]
    expression: AssignmentExpression[66,92] operator="="
      left: Identifier[66,67] name="x"
      right: ConditionalExpression[70,92]
        test: CallExpression[70,77]
          callee: Identifier[70,75] name="check"
        consequent: Literal[80,82] value=20 raw="20"
        alternate: BinaryExpression[85,92] operator="+"
          left: Literal[85,87] value=10 raw="10"
          right: Literal[90,92] value=10 raw="10"
  body[3]: ExpressionStatement[94,145]
    expression: AssignmentExpression[94,144] operator="="
      left: Identifier[94,95] name="x"
      right: ConditionalExpression[98,144]
        test: Identifier[98,102] name="flag"
        consequent: Literal[105,111] value="same" raw="\"same\""
        alternate: ConditionalExpression[114,144]
          test: CallExpression[114,121]
            callee: Identifier[114,119] name="check"
          consequent: BinaryExpression[124,135] operator="+"
            left: Literal[124,128] value="sa" raw="\"sa\""
            right: Literal[131,135] value="me" raw="\"me\""
          alternate: Literal[138,144] value="same" raw="\"same\""
  body[4]: ExpressionStatement[146,161]
    expression: CallExpression[146,160]
      callee: MemberExpression[146,157]
        object: Identifier[146,153] name="console"
        property: Identifier[154,157] name="log"
      arguments: Identifier[158,159] name="x"
  body[5]: VariableDeclaration[162,178] kind="var"
    declarations: VariableDeclarator[166,177]
      id: Identifier[166,172] name="target"
      init: ObjectExpression[175,177]
  body[6]: ExpressionStatement[179,210]
    expression: AssignmentExpression[179,209] operator="="
      left: MemberExpression[179,191]
        object: Identifier[179,185] name="target"
        property: Identifier[186,191] name="value"
      right: ConditionalExpression[194,209]
        test: CallExpression[194,201]
          callee: Identifier[194,199] name="check"
        consequent: Literal[204,205] value=1 raw="1"
        alternate: Literal[208,209] value=1 raw="1"
  body[7]: ExpressionStatement[211,237]
    expression: CallExpression[211,236]
      callee: MemberExpression[211,222]
        object: Identifier[211,218] name="console"
        property: Identifier[219,222] name="log"
      arguments: MemberExpression[223,235]
        object: Identifier[223,229] name="target"
        property: Identifier[230,235] name="value"
```

## prints {"mode":"beautify"}: code

```
var x, flag;
function check() {
  console.log(x);
  return false;
}
x = check() ? 20 : 10 + 10;
x = flag ? "same" : check() ? "sa" + "me" : "same";
console.log(x);
var target = {};
target.value = check() ? 1 : 1;
console.log(target.value);
```

## prints {"mode":"minify"}: code

```
var x,flag;function check(){console.log(x);return false}x=check()?20:10+10;x=flag?"same":check()?"sa"+"me":"same";console.log(x);var target={};target.value=check()?1:1;console.log(target.value);
```

## prints {"mode":"minify","compress":{"defaults":false,"conditionals":true,"evaluate":true,"side_effects":true},"mangle":false}: code

```
var x,flag;function check(){console.log(x);return!1}check(),x=20;flag||check(),x="same";console.log(x);var target={};target.value=(check(),1);console.log(target.value);
```

## prints {"mode":"copy"}: code

```
var x, flag;
function check() {
	console.log(x);
	return false;
}
x = check() ? 20 : 10 + 10;
x = flag ? "same" : check() ? "sa" + "me" : "same";
console.log(x);
var target = {};
target.value = check() ? 1 : 1;
console.log(target.value);

```
