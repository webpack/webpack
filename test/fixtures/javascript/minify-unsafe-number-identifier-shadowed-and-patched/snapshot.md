## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,17] ,[17,18] name[18,19] )[19,20] {[20,21] return[21,27] name[28,34] ([34,35] name[35,36] )[36,37] }[37,38] name[38,45] .[45,46] name[46,49] ([49,50] name[50,51] ([51,52] name[52,53] =>[53,55] string[55,64|56,63]="shadow:" +/-[64,65] name[65,66] ,[66,67] num[67,68] )[68,69] )[69,70] ;[70,71] name[71,77] =[77,78] function[78,86] ([86,87] name[87,88] )[88,89] {[89,90] return[90,96] string[97,105|98,104]="patch:" +/-[105,106] name[106,107] }[107,108] ;[108,109] var[109,112] name[113,114] =[114,115] num[115,116] ;[116,117] name[117,124] .[124,125] name[125,128] ([128,129] name[129,135] ([135,136] name[136,137] )[137,138] )[138,139] end=140
```

## parses: tree

```
Program[0,140] sourceType="module"
  body[0]: FunctionDeclaration[0,38]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,17] name="Number"
    params[1]: Identifier[18,19] name="x"
    body: BlockStatement[20,38]
      body: ReturnStatement[21,37]
        argument: CallExpression[28,37]
          callee: Identifier[28,34] name="Number"
          arguments: Identifier[35,36] name="x"
  body[1]: ExpressionStatement[38,71]
    expression: CallExpression[38,70]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: CallExpression[50,69]
        callee: Identifier[50,51] name="f"
        arguments[0]: ArrowFunctionExpression[52,66] expression
          params: Identifier[52,53] name="x"
          body: BinaryExpression[55,66] operator="+"
            left: Literal[55,64] value="shadow:" raw="'shadow:'"
            right: Identifier[65,66] name="x"
        arguments[1]: Literal[67,68] value=2 raw="2"
  body[2]: ExpressionStatement[71,109]
    expression: AssignmentExpression[71,108] operator="="
      left: Identifier[71,77] name="Number"
      right: FunctionExpression[78,108]
        params: Identifier[87,88] name="x"
        body: BlockStatement[89,108]
          body: ReturnStatement[90,107]
            argument: BinaryExpression[97,107] operator="+"
              left: Literal[97,105] value="patch:" raw="'patch:'"
              right: Identifier[106,107] name="x"
  body[3]: VariableDeclaration[109,117] kind="var"
    declarations: VariableDeclarator[113,116]
      id: Identifier[113,114] name="x"
      init: Literal[115,116] value=2 raw="2"
  body[4]: ExpressionStatement[117,139]
    expression: CallExpression[117,139]
      callee: MemberExpression[117,128]
        object: Identifier[117,124] name="console"
        property: Identifier[125,128] name="log"
      arguments: CallExpression[129,138]
        callee: Identifier[129,135] name="Number"
        arguments: Identifier[136,137] name="x"
```

## prints {"mode":"beautify"}: code

```
function f(Number, x) {
  return Number(x);
}
console.log(f(x => "shadow:" + x, 2));
Number =
  function(x) {
    return "patch:" + x;
  };
var x = 2;
console.log(Number(x));
```

## prints {"mode":"minify"}: code

```
function f(Number,x){return Number(x)}console.log(f(x=>"shadow:"+x,2));Number=function(x){return"patch:"+x};var x=2;console.log(Number(x));
```

## prints {"compress":{"defaults":false,"unsafe":true,"unsafe_math":true},"mangle":false,"module":false,"ecma":2020,"mode":"minify"}: code

```
function f(Number,x){return Number(x)}console.log(f(x=>`shadow:`+x,2));Number=function(x){return`patch:`+x};var x=2;console.log(Number(x));
```

## prints {"mode":"copy"}: code

```
function f(Number,x){return Number(x)}console.log(f(x=>'shadow:'+x,2));Number=function(x){return 'patch:'+x};var x=2;console.log(Number(x))

```
