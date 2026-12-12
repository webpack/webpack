## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ;[9,10] function[11,19] name[20,23] ([23,24] name[24,25] ,[25,26] name[27,28] )[28,29] {[30,31] var[33,36] name[37,38] =[39,40] !/~[41,42] ([42,43] num[43,44] </>/<=/>=[45,47] ([48,49] ([49,50] name[50,51] =[52,53] num[54,55] )[55,56] ,[56,57] string[58,62|59,61]="24" )[62,63] ||[64,66] name[67,68] )[68,69] ?[70,71] num[72,73] :[74,75] name[76,77] ,[77,78] name[81,82] =[83,84] num[85,86] ;[86,87] var[89,92] name[93,97] =[98,99] [[100,101] !/~[101,102] ([102,103] num[103,104] </>/<=/>=[105,107] ([108,109] ([109,110] name[110,111] =[112,113] num[114,115] )[115,116] ,[116,117] string[118,122|119,121]="24" )[122,123] ||[124,126] name[127,128] )[128,129] ?[130,131] num[132,133] :[134,135] name[136,137] ,[137,138] name[139,140] ][140,141] ;[141,142] !/~[144,145] ([145,146] num[146,147] </>/<=/>=[148,150] ([151,152] ([152,153] name[153,154] =[155,156] num[157,158] )[158,159] ,[159,160] string[161,165|162,164]="24" )[165,166] ||[167,169] name[170,171] )[171,172] ?[173,174] name[175,179] .[179,180] name[180,184] ([184,185] string[185,188|186,187]="t" )[188,189] :[190,191] name[192,196] .[196,197] name[197,201] ([201,202] string[202,205|203,204]="f" )[205,206] ;[206,207] return[209,215] [[216,217] name[217,218] ,[218,219] name[220,221] ,[221,222] name[223,224] ,[224,225] name[226,230] ][230,231] ;[231,232] }[233,234] name[235,242] .[242,243] name[243,246] ([246,247] name[247,250] ([250,251] true[251,255] ,[255,256] num[257,258] )[258,259] ,[259,260] name[261,264] ([264,265] false[265,270] ,[270,271] num[272,273] )[273,274] )[274,275] ;[275,276] end=277
```

## parses: tree

```
Program[0,277] sourceType="module"
  body[0]: VariableDeclaration[0,10] kind="var"
    declarations: VariableDeclarator[4,9]
      id: Identifier[4,5] name="c"
      init: Literal[8,9] value=1 raw="1"
  body[1]: FunctionDeclaration[11,234]
    id: Identifier[20,23] name="run"
    params[0]: Identifier[24,25] name="y"
    params[1]: Identifier[27,28] name="z"
    body: BlockStatement[30,234]
      body[0]: VariableDeclaration[33,87] kind="var"
        declarations[0]: VariableDeclarator[37,77]
          id: Identifier[37,38] name="x"
          init: ConditionalExpression[41,77]
            test: UnaryExpression[41,69] prefix operator="!"
              argument: LogicalExpression[43,68] operator="||"
                left: BinaryExpression[43,63] operator=">="
                  left: Literal[43,44] value=1 raw="1"
                  right: SequenceExpression[49,62]
                    expressions[0]: AssignmentExpression[50,55] operator="="
                      left: Identifier[50,51] name="c"
                      right: Literal[54,55] value=0 raw="0"
                    expressions[1]: Literal[58,62] value="24" raw="\"24\""
                right: Identifier[67,68] name="y"
            consequent: Literal[72,73] value=0 raw="0"
            alternate: Identifier[76,77] name="z"
        declarations[1]: VariableDeclarator[81,86]
          id: Identifier[81,82] name="w"
          init: Literal[85,86] value=1 raw="1"
      body[1]: VariableDeclaration[89,142] kind="var"
        declarations: VariableDeclarator[93,141]
          id: Identifier[93,97] name="list"
          init: ArrayExpression[100,141]
            elements[0]: ConditionalExpression[101,137]
              test: UnaryExpression[101,129] prefix operator="!"
                argument: LogicalExpression[103,128] operator="||"
                  left: BinaryExpression[103,123] operator=">="
                    left: Literal[103,104] value=1 raw="1"
                    right: SequenceExpression[109,122]
                      expressions[0]: AssignmentExpression[110,115] operator="="
                        left: Identifier[110,111] name="c"
                        right: Literal[114,115] value=2 raw="2"
                      expressions[1]: Literal[118,122] value="24" raw="\"24\""
                  right: Identifier[127,128] name="y"
              consequent: Literal[132,133] value=0 raw="0"
              alternate: Identifier[136,137] name="z"
            elements[1]: Identifier[139,140] name="w"
      body[2]: ExpressionStatement[144,207]
        expression: ConditionalExpression[144,206]
          test: UnaryExpression[144,172] prefix operator="!"
            argument: LogicalExpression[146,171] operator="||"
              left: BinaryExpression[146,166] operator=">="
                left: Literal[146,147] value=1 raw="1"
                right: SequenceExpression[152,165]
                  expressions[0]: AssignmentExpression[153,158] operator="="
                    left: Identifier[153,154] name="c"
                    right: Literal[157,158] value=3 raw="3"
                  expressions[1]: Literal[161,165] value="24" raw="\"24\""
              right: Identifier[170,171] name="y"
          consequent: CallExpression[175,189]
            callee: MemberExpression[175,184]
              object: Identifier[175,179] name="list"
              property: Identifier[180,184] name="push"
            arguments: Literal[185,188] value="t" raw="\"t\""
          alternate: CallExpression[192,206]
            callee: MemberExpression[192,201]
              object: Identifier[192,196] name="list"
              property: Identifier[197,201] name="push"
            arguments: Literal[202,205] value="f" raw="\"f\""
      body[3]: ReturnStatement[209,232]
        argument: ArrayExpression[216,231]
          elements[0]: Identifier[217,218] name="x"
          elements[1]: Identifier[220,221] name="w"
          elements[2]: Identifier[223,224] name="c"
          elements[3]: Identifier[226,230] name="list"
  body[2]: ExpressionStatement[235,276]
    expression: CallExpression[235,275]
      callee: MemberExpression[235,246]
        object: Identifier[235,242] name="console"
        property: Identifier[243,246] name="log"
      arguments[0]: CallExpression[247,259]
        callee: Identifier[247,250] name="run"
        arguments[0]: Literal[251,255] value=true raw="true"
        arguments[1]: Literal[257,258] value=2 raw="2"
      arguments[1]: CallExpression[261,274]
        callee: Identifier[261,264] name="run"
        arguments[0]: Literal[265,270] value=false raw="false"
        arguments[1]: Literal[272,273] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
var c = 1;
function run(y, z) {
  var x = !(1 >= (c = 0, "24") || y) ? 0 : z, w = 1;
  var list = [!(1 >= (c = 2, "24") || y) ? 0 : z, w];
  !(1 >= (c = 3, "24") || y) ? list.push("t") : list.push("f");
  return [x, w, c, list];
}
console.log(run(true, 2), run(false, 3));
```

## prints {"mode":"minify"}: code

```
var c=1;function run(y,z){var x=!(1>=(c=0,"24")||y)?0:z,w=1;var list=[!(1>=(c=2,"24")||y)?0:z,w];!(1>=(c=3,"24")||y)?list.push("t"):list.push("f");return[x,w,c,list]}console.log(run(true,2),run(false,3));
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var c=1;function run(r,s){var t=(1>=(c=0,"24"),r)?s:0,u=[(1>=(c=2,"24"),r)?s:0,1];1>=(c=3,"24"),r?u.push("f"):u.push("t");return[t,1,c,u]}console.log(run(!0,2),run(!1,3));
```

## prints {"mode":"copy"}: code

```
var c = 1;
function run(y, z) {
	var x = !(1 >= ((c = 0), "24") || y) ? 0 : z,
		w = 1;
	var list = [!(1 >= ((c = 2), "24") || y) ? 0 : z, w];
	!(1 >= ((c = 3), "24") || y) ? list.push("t") : list.push("f");
	return [x, w, c, list];
}
console.log(run(true, 2), run(false, 3));

```
