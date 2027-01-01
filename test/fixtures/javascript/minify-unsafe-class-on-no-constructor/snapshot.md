## tokenizes: tokens

```
comment[0,69|2,69|0,2]// comment[70,105|72,105|70,72]// const[106,111] name[112,119] =[120,121] ([122,123] name[123,129] )[129,130] =>[131,133] {[134,135] try[137,140] {[141,142] name[145,151] ([151,152] )[152,153] ;[153,154] return[157,163] string[164,173|165,172]="defined" ;[173,174] }[176,177] catch[178,183] ([184,185] name[185,190] )[190,191] {[192,193] return[196,202] name[203,208] .[208,209] name[209,213] ;[213,214] }[216,217] }[218,219] ;[219,220] name[221,224] ([224,225] name[225,232] ([232,233] ([233,234] )[234,235] =>[236,238] {[239,240] class[241,246] name[247,253] extends[254,261] name[262,267] ([267,268] num[268,269] )[269,270] {[271,272] }[272,273] }[274,275] )[275,276] )[276,277] ;[277,278] name[279,282] ([282,283] name[283,290] ([290,291] ([291,292] )[292,293] =>[294,296] {[297,298] class[299,304] name[305,311] extends[312,319] name[320,326] .[326,327] name[327,331] ([331,332] {[332,333] }[333,334] )[334,335] {[336,337] }[337,338] }[339,340] )[340,341] )[341,342] ;[342,343] name[344,347] ([347,348] name[348,355] ([355,356] ([356,357] )[357,358] =>[359,361] {[362,363] class[364,369] name[370,376] extends[377,384] new[385,388] name[389,392] ([392,393] )[393,394] {[395,396] }[396,397] }[398,399] )[399,400] )[400,401] ;[401,402] name[403,406] ([406,407] name[407,414] ([414,415] ([415,416] )[416,417] =>[418,420] {[421,422] class[423,428] name[429,435] extends[436,443] name[444,450] ([450,451] name[451,456] )[456,457] {[458,459] }[459,460] }[461,462] )[462,463] )[463,464] ;[464,465] name[466,469] ([469,470] name[470,477] ([477,478] ([478,479] )[479,480] =>[481,483] {[484,485] class[486,491] name[492,498] extends[499,506] name[507,512] {[513,514] }[514,515] }[516,517] )[517,518] )[518,519] ;[519,520] comment[521,579|523,579|521,523]// name[580,583] ([583,584] name[584,591] ([591,592] ([592,593] )[593,594] =>[595,597] {[598,599] class[600,605] name[606,612] extends[613,620] name[621,624] {[625,626] }[626,627] }[628,629] )[629,630] ==/!=/===/!==[631,634] string[635,637|636,636]="" )[637,638] ;[638,639] end=640
```

## parses: tree

```
Program[0,640] sourceType="module"
  body[0]: VariableDeclaration[106,220] kind="const"
    declarations: VariableDeclarator[112,219]
      id: Identifier[112,119] name="defines"
      init: ArrowFunctionExpression[122,219]
        params: Identifier[123,129] name="define"
        body: BlockStatement[134,219]
          body: TryStatement[137,217]
            block: BlockStatement[141,177]
              body[0]: ExpressionStatement[145,154]
                expression: CallExpression[145,153]
                  callee: Identifier[145,151] name="define"
              body[1]: ReturnStatement[157,174]
                argument: Literal[164,173] value="defined" raw="\"defined\""
            handler: CatchClause[178,217]
              param: Identifier[185,190] name="error"
              body: BlockStatement[192,217]
                body: ReturnStatement[196,214]
                  argument: MemberExpression[203,213]
                    object: Identifier[203,208] name="error"
                    property: Identifier[209,213] name="name"
  body[1]: ExpressionStatement[221,278]
    expression: CallExpression[221,277]
      callee: Identifier[221,224] name="say"
      arguments: CallExpression[225,276]
        callee: Identifier[225,232] name="defines"
        arguments: ArrowFunctionExpression[233,275]
          body: BlockStatement[239,275]
            body: ClassDeclaration[241,273]
              id: Identifier[247,253] name="Unread"
              superClass: CallExpression[262,270]
                callee: Identifier[262,267] name="Array"
                arguments: Literal[268,269] value=6 raw="6"
              body: ClassBody[271,273]
  body[2]: ExpressionStatement[279,343]
    expression: CallExpression[279,342]
      callee: Identifier[279,282] name="say"
      arguments: CallExpression[283,341]
        callee: Identifier[283,290] name="defines"
        arguments: ArrowFunctionExpression[291,340]
          body: BlockStatement[297,340]
            body: ClassDeclaration[299,338]
              id: Identifier[305,311] name="Unread"
              superClass: CallExpression[320,335]
                callee: MemberExpression[320,331]
                  object: Identifier[320,326] name="Object"
                  property: Identifier[327,331] name="keys"
                arguments: ObjectExpression[332,334]
              body: ClassBody[336,338]
  body[3]: ExpressionStatement[344,402]
    expression: CallExpression[344,401]
      callee: Identifier[344,347] name="say"
      arguments: CallExpression[348,400]
        callee: Identifier[348,355] name="defines"
        arguments: ArrowFunctionExpression[356,399]
          body: BlockStatement[362,399]
            body: ClassDeclaration[364,397]
              id: Identifier[370,376] name="Unread"
              superClass: NewExpression[385,394]
                callee: Identifier[389,392] name="Map"
              body: ClassBody[395,397]
  body[4]: ExpressionStatement[403,465]
    expression: CallExpression[403,464]
      callee: Identifier[403,406] name="say"
      arguments: CallExpression[407,463]
        callee: Identifier[407,414] name="defines"
        arguments: ArrowFunctionExpression[415,462]
          body: BlockStatement[421,462]
            body: ClassDeclaration[423,460]
              id: Identifier[429,435] name="Unread"
              superClass: CallExpression[444,457]
                callee: Identifier[444,450] name="Object"
                arguments: Identifier[451,456] name="Array"
              body: ClassBody[458,460]
  body[5]: ExpressionStatement[466,520]
    expression: CallExpression[466,519]
      callee: Identifier[466,469] name="say"
      arguments: CallExpression[470,518]
        callee: Identifier[470,477] name="defines"
        arguments: ArrowFunctionExpression[478,517]
          body: BlockStatement[484,517]
            body: ClassDeclaration[486,515]
              id: Identifier[492,498] name="Unread"
              superClass: Identifier[507,512] name="Array"
              body: ClassBody[513,515]
  body[6]: ExpressionStatement[580,639]
    expression: CallExpression[580,638]
      callee: Identifier[580,583] name="say"
      arguments: BinaryExpression[584,637] operator="!=="
        left: CallExpression[584,630]
          callee: Identifier[584,591] name="defines"
          arguments: ArrowFunctionExpression[592,629]
            body: BlockStatement[598,629]
              body: ClassDeclaration[600,627]
                id: Identifier[606,612] name="Unread"
                superClass: Identifier[621,624] name="say"
                body: ClassBody[625,627]
        right: Literal[635,637] raw="\"\""
```

## prints {"mode":"beautify"}: code

```
const defines = (define) => {
  try {
    define();
    return "defined";
  } catch (error) {
    return error.name;
  }
};
say(
  defines(() => {
    class Unread extends(Array(6)){}
  })
);
say(
  defines(() => {
    class Unread extends(Object.keys({})){}
  })
);
say(
  defines(() => {
    class Unread extends(new Map()){}
  })
);
say(
  defines(() => {
    class Unread extends(Object(Array)){}
  })
);
say(
  defines(() => {
    class Unread extends Array {}
  })
);
say(
  defines(() => {
      class Unread extends say {}
    }) !==
    ""
);
```

## prints {"mode":"minify"}: code

```
const defines=define=>{try{define();return"defined"}catch(error){return error.name}};say(defines(()=>{class Unread extends(Array(6)){}}));say(defines(()=>{class Unread extends(Object.keys({})){}}));say(defines(()=>{class Unread extends(new Map){}}));say(defines(()=>{class Unread extends(Object(Array)){}}));say(defines(()=>{class Unread extends Array{}}));say(defines(()=>{class Unread extends say{}})!=="");
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"ecma":2020,"pure_conversions":false},"ecma":2020,"mangle":false}: code

```
const defines=define=>{try{return define(),`defined`}catch(error){return error.name}};say(defines(()=>{class Unread extends([,,,,,,]){}})),say(defines(()=>{class Unread extends([]){}})),say(defines(()=>{class Unread extends(new Map){}})),say(defines(()=>{class Unread extends(Object(Array)){}})),say(defines(()=>{class Unread extends Array{}})),say(defines(()=>{class Unread extends say{}})!==``);
```

## prints {"mode":"minify","sourceType":"script","compress":{"unsafe":true,"passes":2,"ecma":2020,"pure_conversions":false},"ecma":2020,"mangle":{"toplevel":true},"toplevel":true}: code

```
let e=e=>{try{return e(),`defined`}catch(e){return e.name}};say(e(()=>{class e extends([,,,,,,]){}})),say(e(()=>{class e extends([]){}})),say(e(()=>{class e extends(new Map){}})),say(e(()=>{class e extends(Object(Array)){}})),say(e(()=>{class e extends Array{}})),say(e(()=>{class e extends say{}})!==``);
```

## prints {"mode":"copy"}: code

```
// A class nobody reads stays where what it extends is known to be no
// constructor: defining it throws.
const defines = (define) => {
	try {
		define();
		return "defined";
	} catch (error) {
		return error.name;
	}
};
say(defines(() => { class Unread extends Array(6) {} }));
say(defines(() => { class Unread extends Object.keys({}) {} }));
say(defines(() => { class Unread extends new Map() {} }));
say(defines(() => { class Unread extends Object(Array) {} }));
say(defines(() => { class Unread extends Array {} }));
// `unsafe` assumes that any other value is a constructor.
say(defines(() => { class Unread extends say {} }) !== "");

```
