## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,16] )[16,17] {[18,19] name[21,28] .[28,29] name[29,32] ([32,33] name[33,34] *[35,36] num[37,41] *[42,43] num[44,45] )[45,46] ;[46,47] }[48,49] name[50,55] ([55,56] num[56,57] )[57,58] ;[58,59] name[60,65] ([65,66] {[66,67] name[68,75] :[75,76] function[77,85] ([86,87] )[87,88] {[89,90] name[91,98] .[98,99] name[99,102] ([102,103] string[103,112|104,111]="convert" )[112,113] ;[113,114] return[115,121] num[122,123] ;[123,124] }[125,126] }[127,128] )[128,129] ;[129,130] try[131,134] {[135,136] name[138,143] ([143,144] num[144,146]=1n )[146,147] ;[147,148] }[149,150] catch[151,156] ([157,158] name[158,163] )[163,164] {[165,166] name[168,175] .[175,176] name[176,179] ([179,180] name[180,185] .[185,186] name[186,190] ,[190,191] name[192,197] .[197,198] name[198,205] )[205,206] ;[206,207] }[208,209] end=210
```

## parses: tree

```
Program[0,210] sourceType="module"
  body[0]: FunctionDeclaration[0,49]
    id: Identifier[9,14] name="scale"
    params: Identifier[15,16] name="x"
    body: BlockStatement[18,49]
      body: ExpressionStatement[21,47]
        expression: CallExpression[21,46]
          callee: MemberExpression[21,32]
            object: Identifier[21,28] name="console"
            property: Identifier[29,32] name="log"
          arguments: BinaryExpression[33,45] operator="*"
            left: BinaryExpression[33,41] operator="*"
              left: Identifier[33,34] name="x"
              right: Literal[37,41] value=2.25 raw="2.25"
            right: Literal[44,45] value=1 raw="1"
  body[1]: ExpressionStatement[50,59]
    expression: CallExpression[50,58]
      callee: Identifier[50,55] name="scale"
      arguments: Literal[56,57] value=2 raw="2"
  body[2]: ExpressionStatement[60,130]
    expression: CallExpression[60,129]
      callee: Identifier[60,65] name="scale"
      arguments: ObjectExpression[66,128]
        properties: Property[68,126] kind="init"
          key: Identifier[68,75] name="valueOf"
          value: FunctionExpression[77,126]
            body: BlockStatement[89,126]
              body[0]: ExpressionStatement[91,114]
                expression: CallExpression[91,113]
                  callee: MemberExpression[91,102]
                    object: Identifier[91,98] name="console"
                    property: Identifier[99,102] name="log"
                  arguments: Literal[103,112] value="convert" raw="\"convert\""
              body[1]: ReturnStatement[115,124]
                argument: Literal[122,123] value=4 raw="4"
  body[3]: TryStatement[131,209]
    block: BlockStatement[135,150]
      body: ExpressionStatement[138,148]
        expression: CallExpression[138,147]
          callee: Identifier[138,143] name="scale"
          arguments: Literal[144,146] value=1n raw="1n"
    handler: CatchClause[151,209]
      param: Identifier[158,163] name="error"
      body: BlockStatement[165,209]
        body: ExpressionStatement[168,207]
          expression: CallExpression[168,206]
            callee: MemberExpression[168,179]
              object: Identifier[168,175] name="console"
              property: Identifier[176,179] name="log"
            arguments[0]: MemberExpression[180,190]
              object: Identifier[180,185] name="error"
              property: Identifier[186,190] name="name"
            arguments[1]: MemberExpression[192,205]
              object: Identifier[192,197] name="error"
              property: Identifier[198,205] name="message"
```

## prints {"mode":"beautify"}: code

```
function scale(x) {
  console.log(x * 2.25 * 1);
}
scale(2);
scale(
  {
    valueOf: function() {
      console.log("convert");
      return 4;
    }
  }
);
try {
  scale(1n);
} catch (error) {
  console.log(error.name, error.message);
}
```

## prints {"mode":"minify"}: code

```
function scale(x){console.log(x*2.25*1)}scale(2);scale({valueOf:function(){console.log("convert");return 4}});try{scale(1n)}catch(error){console.log(error.name,error.message)}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function scale(x){console.log(x*2.25)}scale(2),scale({valueOf:function(){return console.log("convert"),4}});try{scale(1n)}catch(error){console.log(error.name,error.message)}
```

## prints {"mode":"copy"}: code

```
function scale(x) {
	console.log(x * 2.25 * 1);
}
scale(2);
scale({ valueOf: function () { console.log("convert"); return 4; } });
try {
	scale(1n);
} catch (error) {
	console.log(error.name, error.message);
}

```
