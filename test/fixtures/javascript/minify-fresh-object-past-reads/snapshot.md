## tokenizes: tokens

```
name[0,3] name[4,7] =[8,9] [[10,11] ][11,12] ;[12,13] name[14,17] name[18,23] =[24,25] {[26,27] name[29,32] name[33,37] ([37,38] )[38,39] {[40,41] name[44,47] .[47,48] name[48,52] ([52,53] string[53,58|54,57]="get" )[58,59] ;[59,60] return[63,69] name[70,73] .[73,74] name[74,80] ;[80,81] }[83,84] ,[84,85] name[87,90] name[91,95] ([95,96] name[96,101] )[101,102] {[103,104] name[107,110] .[110,111] name[111,115] ([115,116] string[116,122|117,121]="set " +/-[123,124] name[125,130] )[130,131] ;[131,132] }[134,135] }[136,137] ;[137,138] name[139,142] name[143,148] =[149,150] {[151,152] name[153,162] :[162,163] name[164,169] }[170,171] ;[171,172] name[173,176] name[177,183] =[184,185] {[186,187] name[188,197] :[197,198] name[199,204] }[205,206] ;[206,207] name[208,211] name[212,216] =[217,218] name[219,224] .[224,225] name[225,229] ;[229,230] name[231,237] .[237,238] name[238,242] =[243,244] name[245,249] ;[249,250] name[251,254] name[255,261] =[262,263] {[264,265] name[266,271] :[271,272] num[273,274] }[275,276] ;[276,277] name[278,281] name[282,288] =[289,290] {[291,292] name[293,299] :[299,300] name[301,307] }[308,309] ;[309,310] function[311,319] name[320,324] ([324,325] name[325,331] )[331,332] {[333,334] name[336,342] .[342,343] name[343,348] ++/--[348,350] ;[350,351] }[352,353] name[354,358] ([358,359] name[359,365] )[365,366] ;[366,367] name[368,375] .[375,376] name[376,379] ([379,380] name[380,386] .[386,387] name[387,393] .[393,394] name[394,399] ,[399,400] name[401,407] .[407,408] name[408,414] ==/!=/===/!==[415,418] name[419,425] )[425,426] ;[426,427] var[428,431] name[432,437] =[438,439] {[440,441] name[442,447] :[447,448] num[449,450] }[451,452] ;[452,453] name[454,457] name[458,462] =[463,464] {[465,466] name[467,472] :[472,473] name[474,479] }[480,481] ;[481,482] name[483,488] =[489,490] {[491,492] name[493,498] :[498,499] num[500,501] }[502,503] ;[503,504] name[505,512] .[512,513] name[513,516] ([516,517] name[517,521] .[521,522] name[522,527] .[527,528] name[528,533] ,[533,534] name[535,538] .[538,539] name[539,543] ([543,544] )[544,545] )[545,546] ;[546,547] end=548
```

## parses: tree

```
Program[0,548] sourceType="module"
  body[0]: VariableDeclaration[0,13] kind="let"
    declarations: VariableDeclarator[4,12]
      id: Identifier[4,7] name="log"
      init: ArrayExpression[10,12]
  body[1]: VariableDeclaration[14,138] kind="let"
    declarations: VariableDeclarator[18,137]
      id: Identifier[18,23] name="proto"
      init: ObjectExpression[26,137]
        properties[0]: Property[29,84] kind="get"
          key: Identifier[33,37] name="seen"
          value: FunctionExpression[37,84]
            body: BlockStatement[40,84]
              body[0]: ExpressionStatement[44,60]
                expression: CallExpression[44,59]
                  callee: MemberExpression[44,52]
                    object: Identifier[44,47] name="log"
                    property: Identifier[48,52] name="push"
                  arguments: Literal[53,58] value="get" raw="\"get\""
              body[1]: ReturnStatement[63,81]
                argument: MemberExpression[70,80]
                  object: Identifier[70,73] name="log"
                  property: Identifier[74,80] name="length"
        properties[1]: Property[87,135] kind="set"
          key: Identifier[91,95] name="mark"
          value: FunctionExpression[95,135]
            params: Identifier[96,101] name="value"
            body: BlockStatement[103,135]
              body: ExpressionStatement[107,132]
                expression: CallExpression[107,131]
                  callee: MemberExpression[107,115]
                    object: Identifier[107,110] name="log"
                    property: Identifier[111,115] name="push"
                  arguments: BinaryExpression[116,130] operator="+"
                    left: Literal[116,122] value="set " raw="\"set \""
                    right: Identifier[125,130] name="value"
  body[2]: VariableDeclaration[139,172] kind="let"
    declarations: VariableDeclarator[143,171]
      id: Identifier[143,148] name="first"
      init: ObjectExpression[151,171]
        properties: Property[153,169] kind="init"
          key: Identifier[153,162] name="__proto__"
          value: Identifier[164,169] name="proto"
  body[3]: VariableDeclaration[173,207] kind="let"
    declarations: VariableDeclarator[177,206]
      id: Identifier[177,183] name="second"
      init: ObjectExpression[186,206]
        properties: Property[188,204] kind="init"
          key: Identifier[188,197] name="__proto__"
          value: Identifier[199,204] name="proto"
  body[4]: VariableDeclaration[208,230] kind="let"
    declarations: VariableDeclarator[212,229]
      id: Identifier[212,216] name="read"
      init: MemberExpression[219,229]
        object: Identifier[219,224] name="first"
        property: Identifier[225,229] name="seen"
  body[5]: ExpressionStatement[231,250]
    expression: AssignmentExpression[231,249] operator="="
      left: MemberExpression[231,242]
        object: Identifier[231,237] name="second"
        property: Identifier[238,242] name="mark"
      right: Identifier[245,249] name="read"
  body[6]: VariableDeclaration[251,277] kind="let"
    declarations: VariableDeclarator[255,276]
      id: Identifier[255,261] name="shared"
      init: ObjectExpression[264,276]
        properties: Property[266,274] kind="init"
          key: Identifier[266,271] name="count"
          value: Literal[273,274] value=0 raw="0"
  body[7]: VariableDeclaration[278,310] kind="let"
    declarations: VariableDeclarator[282,309]
      id: Identifier[282,288] name="holder"
      init: ObjectExpression[291,309]
        properties: Property[293,307] kind="init"
          key: Identifier[293,299] name="shared"
          value: Identifier[301,307] name="shared"
  body[8]: FunctionDeclaration[311,353]
    id: Identifier[320,324] name="bump"
    params: Identifier[325,331] name="target"
    body: BlockStatement[333,353]
      body: ExpressionStatement[336,351]
        expression: UpdateExpression[336,350] operator="++"
          argument: MemberExpression[336,348]
            object: Identifier[336,342] name="target"
            property: Identifier[343,348] name="count"
  body[9]: ExpressionStatement[354,367]
    expression: CallExpression[354,366]
      callee: Identifier[354,358] name="bump"
      arguments: Identifier[359,365] name="shared"
  body[10]: ExpressionStatement[368,427]
    expression: CallExpression[368,426]
      callee: MemberExpression[368,379]
        object: Identifier[368,375] name="console"
        property: Identifier[376,379] name="log"
      arguments[0]: MemberExpression[380,399]
        object: MemberExpression[380,393]
          object: Identifier[380,386] name="holder"
          property: Identifier[387,393] name="shared"
        property: Identifier[394,399] name="count"
      arguments[1]: BinaryExpression[401,425] operator="==="
        left: MemberExpression[401,414]
          object: Identifier[401,407] name="holder"
          property: Identifier[408,414] name="shared"
        right: Identifier[419,425] name="shared"
  body[11]: VariableDeclaration[428,453] kind="var"
    declarations: VariableDeclarator[432,452]
      id: Identifier[432,437] name="moved"
      init: ObjectExpression[440,452]
        properties: Property[442,450] kind="init"
          key: Identifier[442,447] name="value"
          value: Literal[449,450] value=1 raw="1"
  body[12]: VariableDeclaration[454,482] kind="let"
    declarations: VariableDeclarator[458,481]
      id: Identifier[458,462] name="kept"
      init: ObjectExpression[465,481]
        properties: Property[467,479] kind="init"
          key: Identifier[467,472] name="moved"
          value: Identifier[474,479] name="moved"
  body[13]: ExpressionStatement[483,504]
    expression: AssignmentExpression[483,503] operator="="
      left: Identifier[483,488] name="moved"
      right: ObjectExpression[491,503]
        properties: Property[493,501] kind="init"
          key: Identifier[493,498] name="value"
          value: Literal[500,501] value=2 raw="2"
  body[14]: ExpressionStatement[505,547]
    expression: CallExpression[505,546]
      callee: MemberExpression[505,516]
        object: Identifier[505,512] name="console"
        property: Identifier[513,516] name="log"
      arguments[0]: MemberExpression[517,533]
        object: MemberExpression[517,527]
          object: Identifier[517,521] name="kept"
          property: Identifier[522,527] name="moved"
        property: Identifier[528,533] name="value"
      arguments[1]: CallExpression[535,545]
        callee: MemberExpression[535,543]
          object: Identifier[535,538] name="log"
          property: Identifier[539,543] name="join"
```

## prints {"mode":"beautify"}: code

```
let log = [];
let proto =
  {
    get seen() {
      log.push("get");
      return log.length;
    },
    set mark(value) {
      log.push("set " + value);
    }
  };
let first = { __proto__: proto };
let second = { __proto__: proto };
let read = first.seen;
second.mark = read;
let shared = { count: 0 };
let holder = { shared: shared };
function bump(target) {
  target.count++;
}
bump(shared);
console.log(holder.shared.count, holder.shared === shared);
var moved = { value: 1 };
let kept = { moved: moved };
moved = { value: 2 };
console.log(kept.moved.value, log.join());
```

## prints {"mode":"minify"}: code

```
let log=[];let proto={get seen(){log.push("get");return log.length},set mark(value){log.push("set "+value)}};let first={__proto__:proto};let second={__proto__:proto};let read=first.seen;second.mark=read;let shared={count:0};let holder={shared:shared};function bump(target){target.count++}bump(shared);console.log(holder.shared.count,holder.shared===shared);var moved={value:1};let kept={moved:moved};moved={value:2};console.log(kept.moved.value,log.join());
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let log=[],proto={get seen(){return log.push("get"),log.length},set mark(value){log.push("set "+value)}},first={__proto__:proto};({__proto__:proto}).mark=first.seen;let shared={count:0},holder={shared:shared};shared.count++,console.log(holder.shared.count,holder.shared===shared);var moved={value:1};let kept={moved:moved};console.log(kept.moved.value,log.join());
```

## prints {"mode":"copy"}: code

```
let log = [];
let proto = {
	get seen() {
		log.push("get");
		return log.length;
	},
	set mark(value) {
		log.push("set " + value);
	}
};
let first = { __proto__: proto };
let second = { __proto__: proto };
let read = first.seen;
second.mark = read;
let shared = { count: 0 };
let holder = { shared: shared };
function bump(target) {
	target.count++;
}
bump(shared);
console.log(holder.shared.count, holder.shared === shared);
var moved = { value: 1 };
let kept = { moved: moved };
moved = { value: 2 };
console.log(kept.moved.value, log.join());

```
