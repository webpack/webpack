## tokenizes: tokens

```
comment[0,72|2,72|0,2]// comment[73,77|77,77|73,77]<!-- var[78,81] name[82,88] =[89,90] num[91,92] ;[92,93] function[94,102] name[103,108] ([108,109] )[109,110] {[111,112] return[113,119] num[120,121] ;[121,122] }[123,124] name[125,132] .[132,133] name[133,136] ([136,137] string[137,145|138,144]="leaked" in[146,148] this[149,153] ,[153,154] string[155,162|156,161]="named" in[163,165] this[166,170] ,[170,171] string[172,181|173,180]="missing" in[182,184] this[185,189] )[189,190] ;[190,191] var[192,195] name[196,201] =[202,203] num[204,205] ;[205,206] for[207,210] ([211,212] var[212,215] name[216,219] in[220,222] this[223,227] )[227,228] {[229,230] if[232,234] ([235,236] name[236,239] ==/!=/===/!==[240,243] string[244,252|245,251]="leaked" ||[253,255] name[256,259] ==/!=/===/!==[260,263] string[264,271|265,270]="named" )[271,272] name[273,278] ++/--[278,280] ;[280,281] }[282,283] name[284,291] .[291,292] name[292,295] ([295,296] name[296,301] )[301,302] ;[302,303] end=304
```

## parses: tree

```
Program[0,304] sourceType="script"
  body[0]: VariableDeclaration[78,93] kind="var"
    declarations: VariableDeclarator[82,92]
      id: Identifier[82,88] name="leaked"
      init: Literal[91,92] value=1 raw="1"
  body[1]: FunctionDeclaration[94,124]
    id: Identifier[103,108] name="named"
    body: BlockStatement[111,124]
      body: ReturnStatement[113,122]
        argument: Literal[120,121] value=2 raw="2"
  body[2]: ExpressionStatement[125,191]
    expression: CallExpression[125,190]
      callee: MemberExpression[125,136]
        object: Identifier[125,132] name="console"
        property: Identifier[133,136] name="log"
      arguments[0]: BinaryExpression[137,153] operator="in"
        left: Literal[137,145] value="leaked" raw="\"leaked\""
        right: ThisExpression[149,153]
      arguments[1]: BinaryExpression[155,170] operator="in"
        left: Literal[155,162] value="named" raw="\"named\""
        right: ThisExpression[166,170]
      arguments[2]: BinaryExpression[172,189] operator="in"
        left: Literal[172,181] value="missing" raw="\"missing\""
        right: ThisExpression[185,189]
  body[3]: VariableDeclaration[192,206] kind="var"
    declarations: VariableDeclarator[196,205]
      id: Identifier[196,201] name="found"
      init: Literal[204,205] value=0 raw="0"
  body[4]: ForInStatement[207,283]
    left: VariableDeclaration[212,219] kind="var"
      declarations: VariableDeclarator[216,219]
        id: Identifier[216,219] name="key"
    right: ThisExpression[223,227]
    body: BlockStatement[229,283]
      body: IfStatement[232,281]
        test: LogicalExpression[236,271] operator="||"
          left: BinaryExpression[236,252] operator="==="
            left: Identifier[236,239] name="key"
            right: Literal[244,252] value="leaked" raw="\"leaked\""
          right: BinaryExpression[256,271] operator="==="
            left: Identifier[256,259] name="key"
            right: Literal[264,271] value="named" raw="\"named\""
        consequent: ExpressionStatement[273,281]
          expression: UpdateExpression[273,280] operator="++"
            argument: Identifier[273,278] name="found"
  body[5]: ExpressionStatement[284,303]
    expression: CallExpression[284,302]
      callee: MemberExpression[284,295]
        object: Identifier[284,291] name="console"
        property: Identifier[292,295] name="log"
      arguments: Identifier[296,301] name="found"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:0)
```

## prints {"mode":"minify","compress":false,"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log("leaked"in this,"named"in this,"missing"in this);var found=0;for(var key in this){if(key==="leaked"||key==="named")found++}console.log(found);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false},"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log("leaked"in this,"named"in this,"missing"in this);var found=0;for(var key in this)key!=="leaked"&&key!=="named"||found++;console.log(found);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"passes":2},"mangle":true,"toplevel":true,"module":false}: code

```
var leaked=1;function named(){return 2}console.log("leaked"in this,"named"in this,"missing"in this);var found=0;for(var key in this)key!=="leaked"&&key!=="named"||found++;console.log(found);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"side_effects":false,"directives":false},"mangle":false,"module":false}: code

```
var leaked=1;function named(){return 2}console.log("leaked"in this,"named"in this,"missing"in this);var found=0;for(var key in this)key!=="leaked"&&key!=="named"||found++;console.log(found);
```

## prints {"mode":"minify","compress":{"pure_getters":false,"pure_conversions":false,"sequences":false},"mangle":true,"ecma":2020,"format":{"semicolons":false},"module":false}: code

```
var leaked=1
function named(){return 2}console.log("leaked"in this,"named"in this,"missing"in this)
var found=0
for(var key in this)key!=="leaked"&&key!=="named"||found++
console.log(found)

```
