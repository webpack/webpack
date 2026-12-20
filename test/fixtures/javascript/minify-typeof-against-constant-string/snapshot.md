## tokenizes: tokens

```
const[0,5] name[6,18] =[19,20] string[21,32|22,31]="undefined" ;[32,33] const[34,39] name[40,44] =[45,46] string[47,55|48,54]="object" ;[55,56] export[57,63] function[64,72] name[73,79] ([79,80] name[80,84] )[84,85] {[86,87] var[89,92] name[93,96] =[97,98] {[99,100] name[101,104] :[104,105] num[106,107] }[108,109] ;[109,110] if[112,114] ([115,116] typeof[116,122] name[123,127] .[127,128] name[128,149] ==/!=/===/!==[150,153] name[154,166] )[166,167] {[168,169] name[172,175] =[176,177] name[178,182] .[182,183] name[183,204] ([204,205] )[205,206] ;[206,207] }[209,210] return[212,218] [[219,220] name[220,223] .[223,224] name[224,227] ,[227,228] typeof[229,235] name[236,240] ==/!=/===/!==[241,244] name[245,249] ][249,250] ;[250,251] }[252,253] name[254,261] .[261,262] name[262,265] ([265,266] name[268,274] ([274,275] {[275,276] name[277,298] :[298,299] ([300,301] )[301,302] =>[303,305] ([306,307] {[307,308] name[309,312] :[312,313] num[314,315] }[316,317] )[317,318] }[319,320] )[320,321] ,[321,322] name[324,330] ([330,331] {[331,332] }[332,333] )[333,334] )[335,336] ;[336,337] end=338
```

## parses: tree

```
Program[0,338] sourceType="module"
  body[0]: VariableDeclaration[0,33] kind="const"
    declarations: VariableDeclarator[6,32]
      id: Identifier[6,18] name="strundefined"
      init: Literal[21,32] value="undefined" raw="\"undefined\""
  body[1]: VariableDeclaration[34,56] kind="const"
    declarations: VariableDeclarator[40,55]
      id: Identifier[40,44] name="kind"
      init: Literal[47,55] value="object" raw="\"object\""
  body[2]: ExportNamedDeclaration[57,253]
    declaration: FunctionDeclaration[64,253]
      id: Identifier[73,79] name="offset"
      params: Identifier[80,84] name="elem"
      body: BlockStatement[86,253]
        body[0]: VariableDeclaration[89,110] kind="var"
          declarations: VariableDeclarator[93,109]
            id: Identifier[93,96] name="box"
            init: ObjectExpression[99,109]
              properties: Property[101,107] kind="init"
                key: Identifier[101,104] name="top"
                value: Literal[106,107] value=0 raw="0"
        body[1]: IfStatement[112,210]
          test: BinaryExpression[116,166] operator="!=="
            left: UnaryExpression[116,149] prefix operator="typeof"
              argument: MemberExpression[123,149]
                object: Identifier[123,127] name="elem"
                property: Identifier[128,149] name="getBoundingClientRect"
            right: Identifier[154,166] name="strundefined"
          consequent: BlockStatement[168,210]
            body: ExpressionStatement[172,207]
              expression: AssignmentExpression[172,206] operator="="
                left: Identifier[172,175] name="box"
                right: CallExpression[178,206]
                  callee: MemberExpression[178,204]
                    object: Identifier[178,182] name="elem"
                    property: Identifier[183,204] name="getBoundingClientRect"
        body[2]: ReturnStatement[212,251]
          argument: ArrayExpression[219,250]
            elements[0]: MemberExpression[220,227]
              object: Identifier[220,223] name="box"
              property: Identifier[224,227] name="top"
            elements[1]: BinaryExpression[229,249] operator="==="
              left: UnaryExpression[229,240] prefix operator="typeof"
                argument: Identifier[236,240] name="elem"
              right: Identifier[245,249] name="kind"
  body[3]: ExpressionStatement[254,337]
    expression: CallExpression[254,336]
      callee: MemberExpression[254,265]
        object: Identifier[254,261] name="console"
        property: Identifier[262,265] name="log"
      arguments[0]: CallExpression[268,321]
        callee: Identifier[268,274] name="offset"
        arguments: ObjectExpression[275,320]
          properties: Property[277,318] kind="init"
            key: Identifier[277,298] name="getBoundingClientRect"
            value: ArrowFunctionExpression[300,318] expression
              body: ObjectExpression[307,317]
                properties: Property[309,315] kind="init"
                  key: Identifier[309,312] name="top"
                  value: Literal[314,315] value=2 raw="2"
      arguments[1]: CallExpression[324,334]
        callee: Identifier[324,330] name="offset"
        arguments: ObjectExpression[331,333]
```

## prints {"mode":"beautify"}: code

```
const strundefined = "undefined";
const kind = "object";
export function offset(elem) {
  var box = { top: 0 };
  if (typeof elem.getBoundingClientRect !== strundefined) {
    box = elem.getBoundingClientRect();
  }
  return [box.top, typeof elem === kind];
}
console.log(offset({ getBoundingClientRect: () => ({ top: 2 }) }), offset({}));
```

## prints {"mode":"minify"}: code

```
const strundefined="undefined";const kind="object";export function offset(elem){var box={top:0};if(typeof elem.getBoundingClientRect!==strundefined){box=elem.getBoundingClientRect()}return[box.top,typeof elem===kind]}console.log(offset({getBoundingClientRect:()=>({top:2})}),offset({}));
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true}: code

```
export function offset(elem){var box={top:0};if(typeof elem.getBoundingClientRect<"u")box=elem.getBoundingClientRect();return[box.top,"object"==typeof elem]}console.log(offset({getBoundingClientRect:()=>({top:2})}),offset({}));
```

## prints {"mode":"copy"}: code

```
const strundefined = "undefined";
const kind = "object";
export function offset(elem) {
	var box = { top: 0 };
	if (typeof elem.getBoundingClientRect !== strundefined) {
		box = elem.getBoundingClientRect();
	}
	return [box.top, typeof elem === kind];
}
console.log(
	offset({ getBoundingClientRect: () => ({ top: 2 }) }),
	offset({})
);

```
