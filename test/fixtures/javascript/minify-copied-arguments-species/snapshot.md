## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] )[17,18] {[19,20] var[22,25] name[26,32] =[33,34] [[35,36] ][36,37] ;[37,38] for[40,43] ([44,45] var[45,48] name[49,54] =[55,56] num[57,58] ;[58,59] name[60,65] </>/<=/>=[66,67] name[68,77] .[77,78] name[78,84] ;[84,85] name[86,91] ++/--[91,93] )[93,94] {[95,96] name[99,105] [[105,106] name[106,111] ][111,112] =[113,114] name[115,124] [[124,125] name[125,130] ][130,131] ;[131,132] }[134,135] return[137,143] name[144,150] .[150,151] name[151,157] ([157,158] num[158,159] )[159,160] ;[160,161] }[162,163] name[164,174] .[174,175] name[175,183] =[184,185] name[186,191] .[191,192] name[192,201] .[201,202] name[202,208] ;[208,209] try[210,213] {[214,215] name[217,222] .[222,223] name[223,232] .[232,233] name[233,239] =[240,241] function[242,250] ([251,252] )[252,253] {[254,255] return[258,264] this[265,269] .[269,270] name[270,276] ;[276,277] }[279,280] ;[280,281] name[283,290] .[290,291] name[291,294] ([294,295] string[295,303|296,302]="concat" ,[303,304] name[305,312] ([312,313] num[313,314] ,[314,315] num[316,317] )[317,318] ,[318,319] name[320,327] ([327,328] num[328,329] )[329,330] )[330,331] ;[331,332] }[333,334] finally[335,342] {[343,344] name[346,351] .[351,352] name[352,361] .[361,362] name[362,368] =[369,370] name[371,381] .[381,382] name[382,390] ;[390,391] }[392,393] end=394
```

## parses: tree

```
Program[0,394] sourceType="module"
  body[0]: FunctionDeclaration[0,163]
    id: Identifier[9,16] name="collect"
    body: BlockStatement[19,163]
      body[0]: VariableDeclaration[22,38] kind="var"
        declarations: VariableDeclarator[26,37]
          id: Identifier[26,32] name="values"
          init: ArrayExpression[35,37]
      body[1]: ForStatement[40,135]
        init: VariableDeclaration[45,58] kind="var"
          declarations: VariableDeclarator[49,58]
            id: Identifier[49,54] name="index"
            init: Literal[57,58] value=0 raw="0"
        test: BinaryExpression[60,84] operator="<"
          left: Identifier[60,65] name="index"
          right: MemberExpression[68,84]
            object: Identifier[68,77] name="arguments"
            property: Identifier[78,84] name="length"
        update: UpdateExpression[86,93] operator="++"
          argument: Identifier[86,91] name="index"
        body: BlockStatement[95,135]
          body: ExpressionStatement[99,132]
            expression: AssignmentExpression[99,131] operator="="
              left: MemberExpression[99,112] computed
                object: Identifier[99,105] name="values"
                property: Identifier[106,111] name="index"
              right: MemberExpression[115,131] computed
                object: Identifier[115,124] name="arguments"
                property: Identifier[125,130] name="index"
      body[2]: ReturnStatement[137,161]
        argument: CallExpression[144,160]
          callee: MemberExpression[144,157]
            object: Identifier[144,150] name="values"
            property: Identifier[151,157] name="concat"
          arguments: Literal[158,159] value=0 raw="0"
  body[1]: ExpressionStatement[164,209]
    expression: AssignmentExpression[164,208] operator="="
      left: MemberExpression[164,183]
        object: Identifier[164,174] name="globalThis"
        property: Identifier[175,183] name="previous"
      right: MemberExpression[186,208]
        object: MemberExpression[186,201]
          object: Identifier[186,191] name="Array"
          property: Identifier[192,201] name="prototype"
        property: Identifier[202,208] name="concat"
  body[2]: TryStatement[210,393]
    block: BlockStatement[214,334]
      body[0]: ExpressionStatement[217,281]
        expression: AssignmentExpression[217,280] operator="="
          left: MemberExpression[217,239]
            object: MemberExpression[217,232]
              object: Identifier[217,222] name="Array"
              property: Identifier[223,232] name="prototype"
            property: Identifier[233,239] name="concat"
          right: FunctionExpression[242,280]
            body: BlockStatement[254,280]
              body: ReturnStatement[258,277]
                argument: MemberExpression[265,276]
                  object: ThisExpression[265,269]
                  property: Identifier[270,276] name="length"
      body[1]: ExpressionStatement[283,332]
        expression: CallExpression[283,331]
          callee: MemberExpression[283,294]
            object: Identifier[283,290] name="console"
            property: Identifier[291,294] name="log"
          arguments[0]: Literal[295,303] value="concat" raw="\"concat\""
          arguments[1]: CallExpression[305,318]
            callee: Identifier[305,312] name="collect"
            arguments[0]: Literal[313,314] value=1 raw="1"
            arguments[1]: Literal[316,317] value=2 raw="2"
          arguments[2]: CallExpression[320,330]
            callee: Identifier[320,327] name="collect"
            arguments: Literal[328,329] value=3 raw="3"
    finalizer: BlockStatement[343,393]
      body: ExpressionStatement[346,391]
        expression: AssignmentExpression[346,390] operator="="
          left: MemberExpression[346,368]
            object: MemberExpression[346,361]
              object: Identifier[346,351] name="Array"
              property: Identifier[352,361] name="prototype"
            property: Identifier[362,368] name="concat"
          right: MemberExpression[371,390]
            object: Identifier[371,381] name="globalThis"
            property: Identifier[382,390] name="previous"
```

## prints {"mode":"beautify"}: code

```
function collect() {
  var values = [];
  for (var index = 0; index < arguments.length; index++) {
    values[index] = arguments[index];
  }
  return values.concat(0);
}
globalThis.previous = Array.prototype.concat;
try {
  Array.prototype.concat = function () {
    return this.length;
  };
  console.log("concat", collect(1, 2), collect(3));
} finally {
  Array.prototype.concat = globalThis.previous;
}
```

## prints {"mode":"minify"}: code

```
function collect(){var values=[];for(var index=0;index<arguments.length;index++){values[index]=arguments[index]}return values.concat(0)}globalThis.previous=Array.prototype.concat;try{Array.prototype.concat=function(){return this.length};console.log("concat",collect(1,2),collect(3))}finally{Array.prototype.concat=globalThis.previous}
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":true,"module":true}: code

```
function o(){var o=[...arguments];return o.concat(0)}globalThis.previous=Array.prototype.concat;try{Array.prototype.concat=function(){return this.length},console.log(`concat`,o(1,2),o(3))}finally{Array.prototype.concat=globalThis.previous}
```

## prints {"mode":"copy"}: code

```
function collect() {
	var values = [];
	for (var index = 0; index < arguments.length; index++) {
		values[index] = arguments[index];
	}
	return values.concat(0);
}
globalThis.previous = Array.prototype.concat;
try {
	Array.prototype.concat = function () {
		return this.length;
	};
	console.log("concat", collect(1, 2), collect(3));
} finally {
	Array.prototype.concat = globalThis.previous;
}

```
