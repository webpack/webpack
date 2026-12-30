## tokenizes: tokens

```
string[0,12|1,11]="use strict" ;[12,13] export[14,20] function[21,29] name[30,39] ([39,40] name[40,45] )[45,46] {[47,48] function[50,58] name[59,68] ([68,69] name[69,74] )[74,75] {[76,77] name[80,87] .[87,88] name[88,91] ([91,92] string[92,98|93,97]="read" ,[98,99] name[100,105] )[105,106] ;[106,107] return[110,116] name[117,122] +/-[123,124] num[125,126] ;[126,127] }[129,130] for[132,135] ([136,137] var[137,140] name[141,146] =[147,148] num[149,150] ;[150,151] name[152,157] </>/<=/>=[158,159] name[160,165] ;[165,166] name[167,172] ++/--[172,174] )[174,175] {[176,177] name[180,187] .[187,188] name[188,191] ([191,192] name[192,201] ([201,202] name[202,207] )[207,208] )[208,209] ;[209,210] }[212,213] }[214,215] name[216,225] ([225,226] num[226,227] )[227,228] ;[228,229] end=230
```

## parses: tree

```
Program[0,230] sourceType="module"
  body[0]: ExpressionStatement[0,13] directive="use strict"
    expression: Literal[0,12] value="use strict" raw="\"use strict\""
  body[1]: ExportNamedDeclaration[14,215]
    declaration: FunctionDeclaration[21,215]
      id: Identifier[30,39] name="readItems"
      params: Identifier[40,45] name="count"
      body: BlockStatement[47,215]
        body[0]: FunctionDeclaration[50,130]
          id: Identifier[59,68] name="readValue"
          params: Identifier[69,74] name="value"
          body: BlockStatement[76,130]
            body[0]: ExpressionStatement[80,107]
              expression: CallExpression[80,106]
                callee: MemberExpression[80,91]
                  object: Identifier[80,87] name="console"
                  property: Identifier[88,91] name="log"
                arguments[0]: Literal[92,98] value="read" raw="\"read\""
                arguments[1]: Identifier[100,105] name="value"
            body[1]: ReturnStatement[110,127]
              argument: BinaryExpression[117,126] operator="+"
                left: Identifier[117,122] name="value"
                right: Literal[125,126] value=1 raw="1"
        body[1]: ForStatement[132,213]
          init: VariableDeclaration[137,150] kind="var"
            declarations: VariableDeclarator[141,150]
              id: Identifier[141,146] name="index"
              init: Literal[149,150] value=0 raw="0"
          test: BinaryExpression[152,165] operator="<"
            left: Identifier[152,157] name="index"
            right: Identifier[160,165] name="count"
          update: UpdateExpression[167,174] operator="++"
            argument: Identifier[167,172] name="index"
          body: BlockStatement[176,213]
            body: ExpressionStatement[180,210]
              expression: CallExpression[180,209]
                callee: MemberExpression[180,191]
                  object: Identifier[180,187] name="console"
                  property: Identifier[188,191] name="log"
                arguments: CallExpression[192,208]
                  callee: Identifier[192,201] name="readValue"
                  arguments: Identifier[202,207] name="index"
  body[2]: ExpressionStatement[216,229]
    expression: CallExpression[216,228]
      callee: Identifier[216,225] name="readItems"
      arguments: Literal[226,227] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
"use strict";
export function readItems(count) {
  function readValue(value) {
    console.log("read", value);
    return value + 1;
  }
  for (var index = 0; index < count; index++) {
    console.log(readValue(index));
  }
}
readItems(3);
```

## prints {"mode":"minify"}: code

```
"use strict";export function readItems(count){function readValue(value){console.log("read",value);return value+1}for(var index=0;index<count;index++){console.log(readValue(index))}}readItems(3);
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
function e(e){return console.log("read",e),e.getAttribute("title")}for(var t=0;t<3;t++)console.log(e({getAttribute:e=>e+t}));
```

## prints {"mode":"copy"}: code

```
"use strict";
export function readItems(count) {
	function readValue(value) {
		console.log("read", value);
		return value + 1;
	}
	for (var index = 0; index < count; index++) {
		console.log(readValue(index));
	}
}
readItems(3);

```

## prints {"mode":"minify","sourceType":"module","compress":{"defaults":true,"toplevel":true,"inline":2,"passes":10},"mangle":false}: code

```
export function readItems(count){for(var index=0;index<count;index++)console.log(function(value){return console.log("read",value),value+1}(index))}readItems(3);
```
