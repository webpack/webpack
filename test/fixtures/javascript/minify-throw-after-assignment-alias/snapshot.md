## tokenizes: tokens

```
var[0,3] name[4,6] =[7,8] function[9,17] ([18,19] name[19,20] ,[20,21] name[22,23] )[23,24] {[25,26] var[31,34] name[35,36] ,[36,37] name[38,39] ,[39,40] name[41,42] =[43,44] name[45,46] +/-[47,48] name[49,50] ,[50,51] name[52,53] =[54,55] name[56,57] *[58,59] name[60,61] ,[61,62] name[63,64] =[65,66] name[67,68] +/-[69,70] name[71,72] ;[72,73] name[78,79] =[80,81] name[82,83] ;[83,84] name[89,90] =[91,92] num[93,94] ;[94,95] throw[100,105] name[106,107] +/-[108,109] name[110,111] ;[111,112] }[113,114] ;[114,115] try[116,119] {[120,121] name[126,128] ([128,129] num[129,130] ,[130,131] num[132,133] )[133,134] ;[134,135] }[136,137] catch[138,143] ([144,145] name[145,146] )[146,147] {[148,149] name[154,161] .[161,162] name[162,165] ([165,166] name[166,167] )[167,168] ;[168,169] }[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: VariableDeclaration[0,115] kind="var"
    declarations: VariableDeclarator[4,114]
      id: Identifier[4,6] name="f1"
      init: FunctionExpression[9,114]
        params[0]: Identifier[19,20] name="x"
        params[1]: Identifier[22,23] name="y"
        body: BlockStatement[25,114]
          body[0]: VariableDeclaration[31,73] kind="var"
            declarations[0]: VariableDeclarator[35,36]
              id: Identifier[35,36] name="a"
            declarations[1]: VariableDeclarator[38,39]
              id: Identifier[38,39] name="b"
            declarations[2]: VariableDeclarator[41,50]
              id: Identifier[41,42] name="r"
              init: BinaryExpression[45,50] operator="+"
                left: Identifier[45,46] name="x"
                right: Identifier[49,50] name="y"
            declarations[3]: VariableDeclarator[52,61]
              id: Identifier[52,53] name="q"
              init: BinaryExpression[56,61] operator="*"
                left: Identifier[56,57] name="r"
                right: Identifier[60,61] name="r"
            declarations[4]: VariableDeclarator[63,72]
              id: Identifier[63,64] name="z"
              init: BinaryExpression[67,72] operator="-"
                left: Identifier[67,68] name="q"
                right: Identifier[71,72] name="r"
          body[1]: ExpressionStatement[78,84]
            expression: AssignmentExpression[78,83] operator="="
              left: Identifier[78,79] name="a"
              right: Identifier[82,83] name="z"
          body[2]: ExpressionStatement[89,95]
            expression: AssignmentExpression[89,94] operator="="
              left: Identifier[89,90] name="b"
              right: Literal[93,94] value=7 raw="7"
          body[3]: ThrowStatement[100,112]
            argument: BinaryExpression[106,111] operator="+"
              left: Identifier[106,107] name="a"
              right: Identifier[110,111] name="b"
  body[1]: TryStatement[116,171]
    block: BlockStatement[120,137]
      body: ExpressionStatement[126,135]
        expression: CallExpression[126,134]
          callee: Identifier[126,128] name="f1"
          arguments[0]: Literal[129,130] value=1 raw="1"
          arguments[1]: Literal[132,133] value=2 raw="2"
    handler: CatchClause[138,171]
      param: Identifier[145,146] name="e"
      body: BlockStatement[148,171]
        body: ExpressionStatement[154,169]
          expression: CallExpression[154,168]
            callee: MemberExpression[154,165]
              object: Identifier[154,161] name="console"
              property: Identifier[162,165] name="log"
            arguments: Identifier[166,167] name="e"
```

## prints {"mode":"beautify"}: code

```
var f1 = function (x, y) {
  var a, b, r = x + y, q = r * r, z = q - r;
  a = z;
  b = 7;
  throw a + b;
};
try {
  f1(1, 2);
} catch (e) {
  console.log(e);
}
```

## prints {"mode":"minify"}: code

```
var f1=function(x,y){var a,b,r=x+y,q=r*r,z=q-r;a=z;b=7;throw a+b};try{f1(1,2)}catch(e){console.log(e)}
```

## prints {"mode":"minify","compress":{"defaults":false,"booleans":true,"collapse_vars":true,"comparisons":true,"conditionals":true,"dead_code":true,"evaluate":true,"hoist_funs":true,"if_return":true,"join_vars":true,"keep_fargs":true,"loops":true,"properties":true,"sequences":true,"side_effects":true,"unused":true},"mangle":false}: code

```
var f1=function(x,y){var r=x+y;throw r*r-r+7};try{f1(1,2)}catch(e){console.log(e)}
```

## prints {"mode":"copy"}: code

```
var f1 = function (x, y) {
    var a, b, r = x + y, q = r * r, z = q - r;
    a = z;
    b = 7;
    throw a + b;
};
try {
    f1(1, 2);
} catch (e) {
    console.log(e);
}

```
