## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] string[11,13|12,12]="" ;[13,14] var[15,18] name[19,24] =[25,26] num[27,28] ;[28,29] function[30,38] name[39,43] ([43,44] )[44,45] {[46,47] name[49,54] ++/--[54,56] ;[56,57] return[59,65] name[66,71] ;[71,72] }[73,74] ([75,76] string[76,79|77,78]="f" &[80,81] string[82,85|83,84]="f" &&[86,88] ([89,90] name[90,94] _=[95,97] string[98,104|99,103]="FAIL" )[104,105] )[105,106] ^[107,108] num[109,110] ;[110,111] ([112,113] string[113,116|114,115]="f" &[117,118] string[119,122|120,121]="f" ||[123,125] ([126,127] name[127,131] _=[132,134] string[135,141|136,140]="PASS" )[141,142] )[142,143] ^[144,145] num[146,147] ;[147,148] ([149,150] name[150,154] _=[155,157] string[158,161|159,160]="!" )[161,162] *[163,164] num[165,166] ;[166,167] ([168,169] name[169,173] ([173,174] )[174,175] |[176,177] num[178,179] )[179,180] +/-[181,182] ([183,184] name[184,188] ([188,189] )[189,190] &[191,192] num[193,194] )[194,195] ;[195,196] !/~[197,198] name[198,202] ([202,203] )[203,204] +/-[205,206] num[207,208] ;[208,209] var[210,213] name[214,220] =[221,222] {[223,224] name[226,233] :[233,234] function[235,243] ([244,245] )[245,246] {[247,248] name[251,256] _=[257,259] num[260,262] ;[262,263] return[266,272] num[273,274] ;[274,275] }[277,278] }[279,280] ;[280,281] name[282,288] ^[289,290] num[291,292] ;[292,293] name[294,301] .[301,302] name[302,305] ([305,306] name[306,310] ,[310,311] name[312,317] ,[317,318] name[319,325] +/-[326,327] num[328,329] )[329,330] ;[330,331] end=332
```

## parses: tree

```
Program[0,332] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,8] name="text"
      init: Literal[11,13] raw="\"\""
  body[1]: VariableDeclaration[15,29] kind="var"
    declarations: VariableDeclarator[19,28]
      id: Identifier[19,24] name="count"
      init: Literal[27,28] value=0 raw="0"
  body[2]: FunctionDeclaration[30,74]
    id: Identifier[39,43] name="step"
    body: BlockStatement[46,74]
      body[0]: ExpressionStatement[49,57]
        expression: UpdateExpression[49,56] operator="++"
          argument: Identifier[49,54] name="count"
      body[1]: ReturnStatement[59,72]
        argument: Identifier[66,71] name="count"
  body[3]: ExpressionStatement[75,111]
    expression: BinaryExpression[75,110] operator="^"
      left: LogicalExpression[76,105] operator="&&"
        left: BinaryExpression[76,85] operator="&"
          left: Literal[76,79] value="f" raw="\"f\""
          right: Literal[82,85] value="f" raw="\"f\""
        right: AssignmentExpression[90,104] operator="+="
          left: Identifier[90,94] name="text"
          right: Literal[98,104] value="FAIL" raw="\"FAIL\""
      right: Literal[109,110] value=1 raw="1"
  body[4]: ExpressionStatement[112,148]
    expression: BinaryExpression[112,147] operator="^"
      left: LogicalExpression[113,142] operator="||"
        left: BinaryExpression[113,122] operator="&"
          left: Literal[113,116] value="f" raw="\"f\""
          right: Literal[119,122] value="f" raw="\"f\""
        right: AssignmentExpression[127,141] operator="+="
          left: Identifier[127,131] name="text"
          right: Literal[135,141] value="PASS" raw="\"PASS\""
      right: Literal[146,147] value=1 raw="1"
  body[5]: ExpressionStatement[149,167]
    expression: BinaryExpression[149,166] operator="*"
      left: AssignmentExpression[150,161] operator="+="
        left: Identifier[150,154] name="text"
        right: Literal[158,161] value="!" raw="\"!\""
      right: Literal[165,166] value=2 raw="2"
  body[6]: ExpressionStatement[168,196]
    expression: BinaryExpression[168,195] operator="+"
      left: BinaryExpression[169,179] operator="|"
        left: CallExpression[169,175]
          callee: Identifier[169,173] name="step"
        right: Literal[178,179] value=0 raw="0"
      right: BinaryExpression[184,194] operator="&"
        left: CallExpression[184,190]
          callee: Identifier[184,188] name="step"
        right: Literal[193,194] value=1 raw="1"
  body[7]: ExpressionStatement[197,209]
    expression: BinaryExpression[197,208] operator="+"
      left: UnaryExpression[197,204] prefix operator="!"
        argument: CallExpression[198,204]
          callee: Identifier[198,202] name="step"
      right: Literal[207,208] value=1 raw="1"
  body[8]: VariableDeclaration[210,281] kind="var"
    declarations: VariableDeclarator[214,280]
      id: Identifier[214,220] name="object"
      init: ObjectExpression[223,280]
        properties: Property[226,278] kind="init"
          key: Identifier[226,233] name="valueOf"
          value: FunctionExpression[235,278]
            body: BlockStatement[247,278]
              body[0]: ExpressionStatement[251,263]
                expression: AssignmentExpression[251,262] operator="+="
                  left: Identifier[251,256] name="count"
                  right: Literal[260,262] value=10 raw="10"
              body[1]: ReturnStatement[266,275]
                argument: Literal[273,274] value=1 raw="1"
  body[9]: ExpressionStatement[282,293]
    expression: BinaryExpression[282,292] operator="^"
      left: Identifier[282,288] name="object"
      right: Literal[291,292] value=1 raw="1"
  body[10]: ExpressionStatement[294,331]
    expression: CallExpression[294,330]
      callee: MemberExpression[294,305]
        object: Identifier[294,301] name="console"
        property: Identifier[302,305] name="log"
      arguments[0]: Identifier[306,310] name="text"
      arguments[1]: Identifier[312,317] name="count"
      arguments[2]: BinaryExpression[319,329] operator="+"
        left: Identifier[319,325] name="object"
        right: Literal[328,329] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
var text = "";
var count = 0;
function step() {
  count++;
  return count;
}
("f" & "f" && (text += "FAIL")) ^ 1;
("f" & "f" || (text += "PASS")) ^ 1;
(text += "!") * 2;
(step() | 0) + (step() & 1);
!step() + 1;
var object =
  {
    valueOf: function() {
      count += 10;
      return 1;
    }
  };
object ^ 1;
console.log(text, count, object + 0);
```

## prints {"mode":"minify"}: code

```
var text="";var count=0;function step(){count++;return count}("f"&"f"&&(text+="FAIL"))^1;("f"&"f"||(text+="PASS"))^1;(text+="!")*2;(step()|0)+(step()&1);!step()+1;var object={valueOf:function(){count+=10;return 1}};object^1;console.log(text,count,object+0);
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_conversions":false},"mangle":false}: code

```
var text="",count=0;function step(){return count++,count}text+="PASS",text+="!",step()|0,step()&1,step();var object={valueOf:function(){return count+=10,1}};object^1,console.log(text,count,object+0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var text="",count=0;function step(){return count++,count}text+="PASS",text+="!",step()|0,step()&1,step();var object={valueOf:function(){return count+=10,1}};console.log(text,count,object+0);
```

## prints {"mode":"copy"}: code

```
var text = "";
var count = 0;
function step() {
	count++;
	return count;
}
("f" & "f" && (text += "FAIL")) ^ 1;
("f" & "f" || (text += "PASS")) ^ 1;
(text += "!") * 2;
(step() | 0) + (step() & 1);
!step() + 1;
var object = {
	valueOf: function () {
		count += 10;
		return 1;
	}
};
object ^ 1;
console.log(text, count, object + 0);

```
