## tokenizes: tokens

```
comment[0,74|2,74|0,2]// comment[75,150|77,150|75,77]// ([151,152] class[152,157] {[158,159] [[161,162] string[162,171|163,170]="destroy" ][171,172] ([172,173] )[173,174] {[175,176] }[176,177] }[178,179] )[179,180] .[180,181] name[181,190] .[190,191] name[191,198] =[199,200] name[201,208] .[208,209] name[209,212] ([212,213] string[213,221|214,220]="method" )[221,222] ;[222,223] ([224,225] class[225,230] {[231,232] name[234,237] [[238,239] string[239,248|240,247]="destroy" ][248,249] ([249,250] name[250,255] )[255,256] {[257,258] name[261,268] .[268,269] name[269,272] ([272,273] string[273,281|274,280]="setter" ,[281,282] name[283,288] )[288,289] ;[289,290] }[292,293] }[294,295] )[295,296] .[296,297] name[297,306] .[306,307] name[307,314] =[315,316] num[317,318] ;[318,319] ([320,321] class[321,326] {[327,328] name[330,333] [[334,335] num[335,336] ][336,337] ([337,338] name[338,343] )[343,344] {[345,346] name[349,356] .[356,357] name[357,360] ([360,361] string[361,369|362,368]="number" ,[369,370] name[371,376] )[376,377] ;[377,378] }[380,381] }[382,383] )[383,384] .[384,385] name[385,394] [[394,395] num[395,396] ][396,397] =[398,399] num[400,401] ;[401,402] ([403,404] class[404,409] {[410,411] name[413,419] name[420,423] [[424,425] string[425,434|426,433]="destroy" ][434,435] ([435,436] name[436,441] )[441,442] {[443,444] name[447,454] .[454,455] name[455,458] ([458,459] string[459,467|460,466]="static" ,[467,468] name[469,474] )[474,475] ;[475,476] }[478,479] }[480,481] )[481,482] .[482,483] name[483,492] .[492,493] name[493,500] =[501,502] num[503,504] ;[504,505] name[506,513] .[513,514] name[514,517] ([517,518] string[518,524|519,523]="done" )[524,525] ;[525,526] end=527
```

## parses: tree

```
Program[0,527] sourceType="module"
  body[0]: ExpressionStatement[151,223]
    expression: AssignmentExpression[151,222] operator="="
      left: MemberExpression[151,198]
        object: MemberExpression[151,190]
          object: ClassExpression[152,179]
            body: ClassBody[158,179]
              body: MethodDefinition[161,177] computed kind="method"
                key: Literal[162,171] value="destroy" raw="\"destroy\""
                value: FunctionExpression[172,177]
                  body: BlockStatement[175,177]
          property: Identifier[181,190] name="prototype"
        property: Identifier[191,198] name="destroy"
      right: CallExpression[201,222]
        callee: MemberExpression[201,212]
          object: Identifier[201,208] name="console"
          property: Identifier[209,212] name="log"
        arguments: Literal[213,221] value="method" raw="\"method\""
  body[1]: ExpressionStatement[224,319]
    expression: AssignmentExpression[224,318] operator="="
      left: MemberExpression[224,314]
        object: MemberExpression[224,306]
          object: ClassExpression[225,295]
            body: ClassBody[231,295]
              body: MethodDefinition[234,293] computed kind="set"
                key: Literal[239,248] value="destroy" raw="\"destroy\""
                value: FunctionExpression[249,293]
                  params: Identifier[250,255] name="value"
                  body: BlockStatement[257,293]
                    body: ExpressionStatement[261,290]
                      expression: CallExpression[261,289]
                        callee: MemberExpression[261,272]
                          object: Identifier[261,268] name="console"
                          property: Identifier[269,272] name="log"
                        arguments[0]: Literal[273,281] value="setter" raw="\"setter\""
                        arguments[1]: Identifier[283,288] name="value"
          property: Identifier[297,306] name="prototype"
        property: Identifier[307,314] name="destroy"
      right: Literal[317,318] value=1 raw="1"
  body[2]: ExpressionStatement[320,402]
    expression: AssignmentExpression[320,401] operator="="
      left: MemberExpression[320,397] computed
        object: MemberExpression[320,394]
          object: ClassExpression[321,383]
            body: ClassBody[327,383]
              body: MethodDefinition[330,381] computed kind="set"
                key: Literal[335,336] value=5 raw="5"
                value: FunctionExpression[337,381]
                  params: Identifier[338,343] name="value"
                  body: BlockStatement[345,381]
                    body: ExpressionStatement[349,378]
                      expression: CallExpression[349,377]
                        callee: MemberExpression[349,360]
                          object: Identifier[349,356] name="console"
                          property: Identifier[357,360] name="log"
                        arguments[0]: Literal[361,369] value="number" raw="\"number\""
                        arguments[1]: Identifier[371,376] name="value"
          property: Identifier[385,394] name="prototype"
        property: Literal[395,396] value=5 raw="5"
      right: Literal[400,401] value=2 raw="2"
  body[3]: ExpressionStatement[403,505]
    expression: AssignmentExpression[403,504] operator="="
      left: MemberExpression[403,500]
        object: MemberExpression[403,492]
          object: ClassExpression[404,481]
            body: ClassBody[410,481]
              body: MethodDefinition[413,479] computed static kind="set"
                key: Literal[425,434] value="destroy" raw="\"destroy\""
                value: FunctionExpression[435,479]
                  params: Identifier[436,441] name="value"
                  body: BlockStatement[443,479]
                    body: ExpressionStatement[447,476]
                      expression: CallExpression[447,475]
                        callee: MemberExpression[447,458]
                          object: Identifier[447,454] name="console"
                          property: Identifier[455,458] name="log"
                        arguments[0]: Literal[459,467] value="static" raw="\"static\""
                        arguments[1]: Identifier[469,474] name="value"
          property: Identifier[483,492] name="prototype"
        property: Identifier[493,500] name="destroy"
      right: Literal[503,504] value=3 raw="3"
  body[4]: ExpressionStatement[506,526]
    expression: CallExpression[506,525]
      callee: MemberExpression[506,517]
        object: Identifier[506,513] name="console"
        property: Identifier[514,517] name="log"
      arguments: Literal[518,524] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
(
  class {
    ["destroy"]() {}
  }
).prototype
  .destroy =
  console.log("method");
(
  class {
    set ["destroy"](value) {
      console.log("setter", value);
    }
  }
).prototype
  .destroy =
  1;
(
  class {
    set [5](value) {
      console.log("number", value);
    }
  }
).prototype[5] =
  2;
(
  class {
    static set ["destroy"](value) {
      console.log("static", value);
    }
  }
).prototype
  .destroy =
  3;
console.log("done");
```

## prints {"mode":"minify"}: code

```
(class{["destroy"](){}}).prototype.destroy=console.log("method");(class{set["destroy"](value){console.log("setter",value)}}).prototype.destroy=1;(class{set[5](value){console.log("number",value)}}).prototype[5]=2;(class{static set["destroy"](value){console.log("static",value)}}).prototype.destroy=3;console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("method"),class{set destroy(value){console.log("setter",value)}}.prototype.destroy=1,class{set 5(value){console.log("number",value)}}.prototype[5]=2,console.log("done");
```

## prints {"mode":"minify","compress":{"side_effects":false},"mangle":false}: code

```
(class{destroy(){}}).prototype.destroy=console.log("method"),class{set destroy(value){console.log("setter",value)}}.prototype.destroy=1,class{set 5(value){console.log("number",value)}}.prototype[5]=2,class{static set destroy(value){console.log("static",value)}}.prototype.destroy=3,console.log("done");
```

## prints {"mode":"minify","compress":{"keepClassnames":true,"keepFnames":true},"mangle":false}: code

```
console.log("method"),class{set destroy(value){console.log("setter",value)}}.prototype.destroy=1,class{set 5(value){console.log("number",value)}}.prototype[5]=2,console.log("done");
```

## prints {"mode":"copy"}: code

```
// A store to a plain class's own `prototype` runs only its value, where a
// computed key is a primitive; an accessor so named still takes the store.
(class {
	["destroy"]() {}
}).prototype.destroy = console.log("method");
(class {
	set ["destroy"](value) {
		console.log("setter", value);
	}
}).prototype.destroy = 1;
(class {
	set [5](value) {
		console.log("number", value);
	}
}).prototype[5] = 2;
(class {
	static set ["destroy"](value) {
		console.log("static", value);
	}
}).prototype.destroy = 3;
console.log("done");

```
