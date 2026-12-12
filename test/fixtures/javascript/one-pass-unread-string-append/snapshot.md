## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,21] )[21,22] {[23,24] var[26,29] name[30,34] =[35,36] string[37,39|38,38]="" ;[39,40] name[42,49] .[49,50] name[50,53] ([53,54] string[54,62|55,61]="repeat" ,[62,63] name[64,69] )[69,70] ;[70,71] for[73,76] ([77,78] var[78,81] name[82,83] =[84,85] num[86,87] ;[87,88] name[89,90] </>/<=/>=[91,92] name[93,98] ;[98,99] name[100,101] ++/--[101,103] )[103,104] name[105,109] _=[110,112] string[113,116|114,115]="x" ;[116,117] name[119,123] _=[124,126] string[127,130|128,129]="-" ;[130,131] }[132,133] name[134,140] ([140,141] num[141,142] )[142,143] ;[143,144] function[146,154] name[155,159] ([159,160] name[160,165] )[165,166] {[167,168] var[170,173] name[174,178] =[179,180] string[181,183|182,182]="" ;[183,184] name[186,190] _=[191,193] string[194,197|195,196]="y" ;[197,198] return[200,206] name[207,211] +/-[212,213] name[214,219] ;[219,220] }[221,222] name[223,230] .[230,231] name[231,234] ([234,235] name[235,239] ([239,240] num[240,241] )[241,242] )[242,243] ;[243,244] function[246,254] name[255,264] ([264,265] name[265,270] )[270,271] {[272,273] var[275,278] name[279,283] =[284,285] name[286,291] ;[291,292] name[294,298] _=[299,301] string[302,305|303,304]="z" ;[305,306] name[308,315] .[315,316] name[316,319] ([319,320] string[320,331|321,330]="converted" )[331,332] ;[332,333] }[334,335] name[336,345] ([345,346] {[346,347] name[349,357] :[357,358] function[359,367] ([368,369] )[369,370] {[371,372] name[375,382] .[382,383] name[383,386] ([386,387] string[387,397|388,396]="toString" )[397,398] ;[398,399] return[402,408] string[409,411|410,410]="" ;[411,412] }[414,415] }[416,417] )[417,418] ;[418,419] function[421,429] name[430,437] ([437,438] )[438,439] {[440,441] var[443,446] name[447,451] =[452,453] string[454,456|455,455]="" ;[456,457] name[459,463] _=[464,466] string[467,470|468,469]="w" ;[470,471] return[473,479] function[480,488] ([489,490] )[490,491] {[492,493] return[496,502] name[503,507] ;[507,508] }[510,511] ;[511,512] }[513,514] name[515,522] .[522,523] name[523,526] ([526,527] name[527,534] ([534,535] )[535,536] ([536,537] )[537,538] )[538,539] ;[539,540] var[542,545] name[546,552] =[553,554] string[555,557|556,556]="" ;[557,558] name[559,565] _=[566,568] string[569,572|570,571]="1" ;[572,573] name[574,581] .[581,582] name[582,585] ([585,586] string[586,594|587,593]="global" )[594,595] ;[595,596] end=597
```

## parses: tree

```
Program[0,597] sourceType="module"
  body[0]: FunctionDeclaration[0,133]
    id: Identifier[9,15] name="repeat"
    params: Identifier[16,21] name="count"
    body: BlockStatement[23,133]
      body[0]: VariableDeclaration[26,40] kind="var"
        declarations: VariableDeclarator[30,39]
          id: Identifier[30,34] name="text"
          init: Literal[37,39] raw="\"\""
      body[1]: ExpressionStatement[42,71]
        expression: CallExpression[42,70]
          callee: MemberExpression[42,53]
            object: Identifier[42,49] name="console"
            property: Identifier[50,53] name="log"
          arguments[0]: Literal[54,62] value="repeat" raw="\"repeat\""
          arguments[1]: Identifier[64,69] name="count"
      body[2]: ForStatement[73,117]
        init: VariableDeclaration[78,87] kind="var"
          declarations: VariableDeclarator[82,87]
            id: Identifier[82,83] name="i"
            init: Literal[86,87] value=0 raw="0"
        test: BinaryExpression[89,98] operator="<"
          left: Identifier[89,90] name="i"
          right: Identifier[93,98] name="count"
        update: UpdateExpression[100,103] operator="++"
          argument: Identifier[100,101] name="i"
        body: ExpressionStatement[105,117]
          expression: AssignmentExpression[105,116] operator="+="
            left: Identifier[105,109] name="text"
            right: Literal[113,116] value="x" raw="\"x\""
      body[3]: ExpressionStatement[119,131]
        expression: AssignmentExpression[119,130] operator="+="
          left: Identifier[119,123] name="text"
          right: Literal[127,130] value="-" raw="\"-\""
  body[1]: ExpressionStatement[134,144]
    expression: CallExpression[134,143]
      callee: Identifier[134,140] name="repeat"
      arguments: Literal[141,142] value=3 raw="3"
  body[2]: FunctionDeclaration[146,222]
    id: Identifier[155,159] name="kept"
    params: Identifier[160,165] name="count"
    body: BlockStatement[167,222]
      body[0]: VariableDeclaration[170,184] kind="var"
        declarations: VariableDeclarator[174,183]
          id: Identifier[174,178] name="text"
          init: Literal[181,183] raw="\"\""
      body[1]: ExpressionStatement[186,198]
        expression: AssignmentExpression[186,197] operator="+="
          left: Identifier[186,190] name="text"
          right: Literal[194,197] value="y" raw="\"y\""
      body[2]: ReturnStatement[200,220]
        argument: BinaryExpression[207,219] operator="+"
          left: Identifier[207,211] name="text"
          right: Identifier[214,219] name="count"
  body[3]: ExpressionStatement[223,244]
    expression: CallExpression[223,243]
      callee: MemberExpression[223,234]
        object: Identifier[223,230] name="console"
        property: Identifier[231,234] name="log"
      arguments: CallExpression[235,242]
        callee: Identifier[235,239] name="kept"
        arguments: Literal[240,241] value=1 raw="1"
  body[4]: FunctionDeclaration[246,335]
    id: Identifier[255,264] name="converted"
    params: Identifier[265,270] name="value"
    body: BlockStatement[272,335]
      body[0]: VariableDeclaration[275,292] kind="var"
        declarations: VariableDeclarator[279,291]
          id: Identifier[279,283] name="text"
          init: Identifier[286,291] name="value"
      body[1]: ExpressionStatement[294,306]
        expression: AssignmentExpression[294,305] operator="+="
          left: Identifier[294,298] name="text"
          right: Literal[302,305] value="z" raw="\"z\""
      body[2]: ExpressionStatement[308,333]
        expression: CallExpression[308,332]
          callee: MemberExpression[308,319]
            object: Identifier[308,315] name="console"
            property: Identifier[316,319] name="log"
          arguments: Literal[320,331] value="converted" raw="\"converted\""
  body[5]: ExpressionStatement[336,419]
    expression: CallExpression[336,418]
      callee: Identifier[336,345] name="converted"
      arguments: ObjectExpression[346,417]
        properties: Property[349,415] kind="init"
          key: Identifier[349,357] name="toString"
          value: FunctionExpression[359,415]
            body: BlockStatement[371,415]
              body[0]: ExpressionStatement[375,399]
                expression: CallExpression[375,398]
                  callee: MemberExpression[375,386]
                    object: Identifier[375,382] name="console"
                    property: Identifier[383,386] name="log"
                  arguments: Literal[387,397] value="toString" raw="\"toString\""
              body[1]: ReturnStatement[402,412]
                argument: Literal[409,411] raw="\"\""
  body[6]: FunctionDeclaration[421,514]
    id: Identifier[430,437] name="closure"
    body: BlockStatement[440,514]
      body[0]: VariableDeclaration[443,457] kind="var"
        declarations: VariableDeclarator[447,456]
          id: Identifier[447,451] name="text"
          init: Literal[454,456] raw="\"\""
      body[1]: ExpressionStatement[459,471]
        expression: AssignmentExpression[459,470] operator="+="
          left: Identifier[459,463] name="text"
          right: Literal[467,470] value="w" raw="\"w\""
      body[2]: ReturnStatement[473,512]
        argument: FunctionExpression[480,511]
          body: BlockStatement[492,511]
            body: ReturnStatement[496,508]
              argument: Identifier[503,507] name="text"
  body[7]: ExpressionStatement[515,540]
    expression: CallExpression[515,539]
      callee: MemberExpression[515,526]
        object: Identifier[515,522] name="console"
        property: Identifier[523,526] name="log"
      arguments: CallExpression[527,538]
        callee: CallExpression[527,536]
          callee: Identifier[527,534] name="closure"
  body[8]: VariableDeclaration[542,558] kind="var"
    declarations: VariableDeclarator[546,557]
      id: Identifier[546,552] name="global"
      init: Literal[555,557] raw="\"\""
  body[9]: ExpressionStatement[559,573]
    expression: AssignmentExpression[559,572] operator="+="
      left: Identifier[559,565] name="global"
      right: Literal[569,572] value="1" raw="\"1\""
  body[10]: ExpressionStatement[574,596]
    expression: CallExpression[574,595]
      callee: MemberExpression[574,585]
        object: Identifier[574,581] name="console"
        property: Identifier[582,585] name="log"
      arguments: Literal[586,594] value="global" raw="\"global\""
```

## prints {"mode":"beautify"}: code

```
function repeat(count) {
  var text = "";
  console.log("repeat", count);
  for (var i = 0; i < count; i++) text += "x";
  text += "-";
}
repeat(3);
function kept(count) {
  var text = "";
  text += "y";
  return text + count;
}
console.log(kept(1));
function converted(value) {
  var text = value;
  text += "z";
  console.log("converted");
}
converted(
  {
    toString: function() {
      console.log("toString");
      return "";
    }
  }
);
function closure() {
  var text = "";
  text += "w";
  return function() {
    return text;
  };
}
console.log(closure()());
var global = "";
global += "1";
console.log("global");
```

## prints {"mode":"minify"}: code

```
function repeat(count){var text="";console.log("repeat",count);for(var i=0;i<count;i++)text+="x";text+="-"}repeat(3);function kept(count){var text="";text+="y";return text+count}console.log(kept(1));function converted(value){var text=value;text+="z";console.log("converted")}converted({toString:function(){console.log("toString");return""}});function closure(){var text="";text+="w";return function(){return text}}console.log(closure()());var global="";global+="1";console.log("global");
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("repeat",3);for(var i=0;i<3;i++);console.log("y1"),function(value){var text=value;text+="z",console.log("converted")}({toString:function(){console.log("toString");return""}}),console.log(function(){var text="";return text+="w",function(){return text}}()()),console.log("global");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function repeat(count){console.log("repeat",count);for(var i=0;i<count;i++);}repeat(3);function kept(count){return"y"+count}console.log(kept(1));function converted(value){var text=value;text+="z",console.log("converted")}converted({toString:function(){console.log("toString");return""}});function closure(){var text="";return text+="w",function(){return text}}console.log(closure()());var global="";global+="1",console.log("global");
```

## prints {"mode":"copy"}: code

```
function repeat(count) {
	var text = "";
	console.log("repeat", count);
	for (var i = 0; i < count; i++) text += "x";
	text += "-";
}
repeat(3);

function kept(count) {
	var text = "";
	text += "y";
	return text + count;
}
console.log(kept(1));

function converted(value) {
	var text = value;
	text += "z";
	console.log("converted");
}
converted({
	toString: function () {
		console.log("toString");
		return "";
	}
});

function closure() {
	var text = "";
	text += "w";
	return function () {
		return text;
	};
}
console.log(closure()());

var global = "";
global += "1";
console.log("global");

```
