## tokenizes: tokens

```
comment[0,79|2,79|0,2]// comment[80,136|82,136|80,82]// const[137,142] name[143,153] =[154,155] ([156,157] name[157,161] )[161,162] =>[163,165] name[167,171] .[171,172] name[172,179] ([179,180] regexp[180,186|181,184|185,186]=/[<]/g ,[186,187] ([188,189] name[189,194] )[194,195] =>[196,198] {[199,200] if[203,205] ([206,207] name[207,212] ==/!=/===/!==[213,216] string[217,220|218,219]="<" )[220,221] return[222,228] string[229,238|230,237]="\\u003c" ;[238,239] throw[242,247] new[248,251] name[252,257] ([257,258] string[262,385|263,384]="escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync." )[388,389] ;[389,390] }[392,393] )[393,394] ;[394,395] function[396,404] name[405,415] ([415,416] name[416,420] )[420,421] {[422,423] return[425,431] name[432,436] .[436,437] name[437,444] ([444,445] regexp[445,451|446,449|450,451]=/[&]/g ,[451,452] ([453,454] name[454,459] )[459,460] =>[461,463] {[464,465] if[468,470] ([471,472] name[472,477] ==/!=/===/!==[478,481] string[482,485|483,484]="&" )[485,486] return[487,493] string[494,503|495,502]="\\u0026" ;[503,504] throw[507,512] new[513,516] name[517,522] ([522,523] string[527,650|528,649]="escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync." )[653,654] ;[654,655] }[657,658] )[658,659] ;[659,660] }[661,662] const[663,668] name[669,675] =[676,677] ([678,679] name[679,684] )[684,685] =>[686,688] {[689,690] const[692,697] name[698,701] =[702,703] [[704,705] name[705,715] ([715,716] name[716,721] [[721,722] num[722,723] ][723,724] )[724,725] ,[725,726] name[727,737] ([737,738] name[738,743] [[743,744] num[744,745] ][745,746] )[746,747] ][747,748] ;[748,749] for[751,754] ([755,756] const[756,761] name[762,766] name[767,769] name[770,775] )[775,776] {[777,778] const[781,786] name[787,792] =[793,794] name[795,805] ([805,806] name[806,810] )[810,811] ;[811,812] name[815,818] .[818,819] name[819,823] ([823,824] name[824,829] ,[829,830] name[831,836] .[836,837] name[837,843] )[843,844] ;[844,845] }[847,848] return[850,856] name[857,860] .[860,861] name[861,865] ([865,866] )[866,867] ;[867,868] }[869,870] ;[870,871] const[872,877] name[878,883] =[884,885] ([886,887] name[887,892] )[892,893] =>[894,896] {[897,898] name[900,903] name[904,909] =[910,911] num[912,913] ;[913,914] const[916,921] name[922,928] =[929,930] ([931,932] name[932,936] )[936,937] =>[938,940] {[941,942] const[945,950] name[951,955] =[956,957] name[958,962] .[962,963] name[963,969] ;[969,970] if[973,975] ([976,977] name[977,981] </>/<=/>=[982,983] num[984,985] )[985,986] name[987,992] _=[993,995] name[996,1000] ;[1000,1001] return[1004,1010] name[1011,1015] ;[1015,1016] }[1018,1019] ;[1019,1020] for[1022,1025] ([1026,1027] const[1027,1032] name[1033,1037] name[1038,1040] name[1041,1046] )[1046,1047] name[1048,1055] .[1055,1056] name[1056,1059] ([1059,1060] name[1060,1066] ([1066,1067] name[1067,1071] )[1071,1072] )[1072,1073] ;[1073,1074] return[1076,1082] name[1083,1088] ;[1088,1089] }[1090,1091] ;[1091,1092] name[1093,1100] .[1100,1101] name[1101,1104] ([1104,1105] name[1105,1111] ([1111,1112] [[1112,1113] string[1113,1118|1114,1117]="a<b" ,[1118,1119] string[1120,1125|1121,1124]="c&d" ][1125,1126] )[1126,1127] ,[1127,1128] name[1129,1134] ([1134,1135] [[1135,1136] string[1136,1140|1137,1139]="ab" ,[1140,1141] string[1142,1147|1143,1146]="abc" ][1147,1148] )[1148,1149] )[1149,1150] ;[1150,1151] end=1152
```

## parses: tree

```
Program[0,1152] sourceType="module"
  body[0]: VariableDeclaration[137,395] kind="const"
    declarations: VariableDeclarator[143,394]
      id: Identifier[143,153] name="escapeText"
      init: ArrowFunctionExpression[156,394] expression
        params: Identifier[157,161] name="text"
        body: CallExpression[167,394]
          callee: MemberExpression[167,179]
            object: Identifier[167,171] name="text"
            property: Identifier[172,179] name="replace"
          arguments[0]: Literal[180,186] raw="/[<]/g"
          arguments[1]: ArrowFunctionExpression[188,393]
            params: Identifier[189,194] name="match"
            body: BlockStatement[199,393]
              body[0]: IfStatement[203,239]
                test: BinaryExpression[207,220] operator="==="
                  left: Identifier[207,212] name="match"
                  right: Literal[217,220] value="<" raw="\"<\""
                consequent: ReturnStatement[222,239]
                  argument: Literal[229,238] value="\\u003c" raw="\"\\\\u003c\""
              body[1]: ThrowStatement[242,390]
                argument: NewExpression[248,389]
                  callee: Identifier[252,257] name="Error"
                  arguments: Literal[262,385] value="escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync." raw="\"escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.\""
  body[1]: FunctionDeclaration[396,662]
    id: Identifier[405,415] name="escapeList"
    params: Identifier[416,420] name="text"
    body: BlockStatement[422,662]
      body: ReturnStatement[425,660]
        argument: CallExpression[432,659]
          callee: MemberExpression[432,444]
            object: Identifier[432,436] name="text"
            property: Identifier[437,444] name="replace"
          arguments[0]: Literal[445,451] raw="/[&]/g"
          arguments[1]: ArrowFunctionExpression[453,658]
            params: Identifier[454,459] name="match"
            body: BlockStatement[464,658]
              body[0]: IfStatement[468,504]
                test: BinaryExpression[472,485] operator="==="
                  left: Identifier[472,477] name="match"
                  right: Literal[482,485] value="&" raw="\"&\""
                consequent: ReturnStatement[487,504]
                  argument: Literal[494,503] value="\\u0026" raw="\"\\\\u0026\""
              body[1]: ThrowStatement[507,655]
                argument: NewExpression[513,654]
                  callee: Identifier[517,522] name="Error"
                  arguments: Literal[527,650] value="escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync." raw="\"escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.\""
  body[2]: VariableDeclaration[663,871] kind="const"
    declarations: VariableDeclarator[669,870]
      id: Identifier[669,675] name="render"
      init: ArrowFunctionExpression[678,870]
        params: Identifier[679,684] name="items"
        body: BlockStatement[689,870]
          body[0]: VariableDeclaration[692,749] kind="const"
            declarations: VariableDeclarator[698,748]
              id: Identifier[698,701] name="out"
              init: ArrayExpression[704,748]
                elements[0]: CallExpression[705,725]
                  callee: Identifier[705,715] name="escapeText"
                  arguments: MemberExpression[716,724] computed
                    object: Identifier[716,721] name="items"
                    property: Literal[722,723] value=0 raw="0"
                elements[1]: CallExpression[727,747]
                  callee: Identifier[727,737] name="escapeText"
                  arguments: MemberExpression[738,746] computed
                    object: Identifier[738,743] name="items"
                    property: Literal[744,745] value=1 raw="1"
          body[1]: ForOfStatement[751,848]
            left: VariableDeclaration[756,766] kind="const"
              declarations: VariableDeclarator[762,766]
                id: Identifier[762,766] name="item"
            right: Identifier[770,775] name="items"
            body: BlockStatement[777,848]
              body[0]: VariableDeclaration[781,812] kind="const"
                declarations: VariableDeclarator[787,811]
                  id: Identifier[787,792] name="shown"
                  init: CallExpression[795,811]
                    callee: Identifier[795,805] name="escapeList"
                    arguments: Identifier[806,810] name="item"
              body[1]: ExpressionStatement[815,845]
                expression: CallExpression[815,844]
                  callee: MemberExpression[815,823]
                    object: Identifier[815,818] name="out"
                    property: Identifier[819,823] name="push"
                  arguments[0]: Identifier[824,829] name="shown"
                  arguments[1]: MemberExpression[831,843]
                    object: Identifier[831,836] name="shown"
                    property: Identifier[837,843] name="length"
          body[2]: ReturnStatement[850,868]
            argument: CallExpression[857,867]
              callee: MemberExpression[857,865]
                object: Identifier[857,860] name="out"
                property: Identifier[861,865] name="join"
  body[3]: VariableDeclaration[872,1092] kind="const"
    declarations: VariableDeclarator[878,1091]
      id: Identifier[878,883] name="count"
      init: ArrowFunctionExpression[886,1091]
        params: Identifier[887,892] name="items"
        body: BlockStatement[897,1091]
          body[0]: VariableDeclaration[900,914] kind="let"
            declarations: VariableDeclarator[904,913]
              id: Identifier[904,909] name="total"
              init: Literal[912,913] value=0 raw="0"
          body[1]: VariableDeclaration[916,1020] kind="const"
            declarations: VariableDeclarator[922,1019]
              id: Identifier[922,928] name="sizeOf"
              init: ArrowFunctionExpression[931,1019]
                params: Identifier[932,936] name="item"
                body: BlockStatement[941,1019]
                  body[0]: VariableDeclaration[945,970] kind="const"
                    declarations: VariableDeclarator[951,969]
                      id: Identifier[951,955] name="size"
                      init: MemberExpression[958,969]
                        object: Identifier[958,962] name="item"
                        property: Identifier[963,969] name="length"
                  body[1]: IfStatement[973,1001]
                    test: BinaryExpression[977,985] operator=">"
                      left: Identifier[977,981] name="size"
                      right: Literal[984,985] value=2 raw="2"
                    consequent: ExpressionStatement[987,1001]
                      expression: AssignmentExpression[987,1000] operator="+="
                        left: Identifier[987,992] name="total"
                        right: Identifier[996,1000] name="size"
                  body[2]: ReturnStatement[1004,1016]
                    argument: Identifier[1011,1015] name="size"
          body[2]: ForOfStatement[1022,1074]
            left: VariableDeclaration[1027,1037] kind="const"
              declarations: VariableDeclarator[1033,1037]
                id: Identifier[1033,1037] name="item"
            right: Identifier[1041,1046] name="items"
            body: ExpressionStatement[1048,1074]
              expression: CallExpression[1048,1073]
                callee: MemberExpression[1048,1059]
                  object: Identifier[1048,1055] name="console"
                  property: Identifier[1056,1059] name="log"
                arguments: CallExpression[1060,1072]
                  callee: Identifier[1060,1066] name="sizeOf"
                  arguments: Identifier[1067,1071] name="item"
          body[3]: ReturnStatement[1076,1089]
            argument: Identifier[1083,1088] name="total"
  body[4]: ExpressionStatement[1093,1151]
    expression: CallExpression[1093,1150]
      callee: MemberExpression[1093,1104]
        object: Identifier[1093,1100] name="console"
        property: Identifier[1101,1104] name="log"
      arguments[0]: CallExpression[1105,1127]
        callee: Identifier[1105,1111] name="render"
        arguments: ArrayExpression[1112,1126]
          elements[0]: Literal[1113,1118] value="a<b" raw="\"a<b\""
          elements[1]: Literal[1120,1125] value="c&d" raw="\"c&d\""
      arguments[1]: CallExpression[1129,1149]
        callee: Identifier[1129,1134] name="count"
        arguments: ArrayExpression[1135,1148]
          elements[0]: Literal[1136,1140] value="ab" raw="\"ab\""
          elements[1]: Literal[1142,1147] value="abc" raw="\"abc\""
```

## prints {"mode":"beautify"}: code

```
const escapeText = (text) => text.replace(/[<]/g, (match) => {
  if (match === "<") return "\\u003c";
  throw new Error(
    "escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
  );
});
function escapeList(text) {
  return text.replace(/[&]/g, (match) => {
    if (match === "&") return "\\u0026";
    throw new Error(
      "escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
    );
  });
}
const render = (items) => {
  const out = [escapeText(items[0]), escapeText(items[1])];
  for (const item of items) {
    const shown = escapeList(item);
    out.push(shown, shown.length);
  }
  return out.join();
};
const count = (items) => {
  let total = 0;
  const sizeOf = (item) => {
    const size = item.length;
    if (size > 2) total += size;
    return size;
  };
  for (const item of items) console.log(sizeOf(item));
  return total;
};
console.log(render(["a<b", "c&d"]), count(["ab", "abc"]));
```

## prints {"mode":"minify"}: code

```
const escapeText=text=>text.replace(/[<]/g,match=>{if(match==="<")return"\\u003c";throw new Error("escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.")});function escapeList(text){return text.replace(/[&]/g,match=>{if(match==="&")return"\\u0026";throw new Error("escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.")})}const render=items=>{const out=[escapeText(items[0]),escapeText(items[1])];for(const item of items){const shown=escapeList(item);out.push(shown,shown.length)}return out.join()};const count=items=>{let total=0;const sizeOf=item=>{const size=item.length;if(size>2)total+=size;return size};for(const item of items)console.log(sizeOf(item));return total};console.log(render(["a<b","c&d"]),count(["ab","abc"]));
```

## prints {"mode":"minify","sourceType":"module","module":true,"compress":{},"mangle":true}: code

```
let t=t=>t.replace(/[<]/g,t=>{if(t==="<")return"\\u003c";throw Error("escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.")});function e(t){return t.replace(/[&]/g,t=>{if(t==="&")return"\\u0026";throw Error("escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync.")})}console.log((o=>{let n=[t(o[0]),t(o[1])];for(let t of o){let o=e(t);n.push(o,o.length)}return n.join()})(["a<b","c&d"]),(t=>{let e=0;for(let o of t)console.log((t=>{let o=t.length;return o>2&&(e+=o),o})(o));return e})(["ab","abc"]));
```

## prints {"mode":"copy"}: code

```
// A function a loop calls stays where it is when it holds a long string, whose
// like stands beside it; a short one moves to the call.
const escapeText = (text) =>
	text.replace(/[<]/g, (match) => {
		if (match === "<") return "\\u003c";
		throw new Error(
			"escapeText met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
		);
	});
function escapeList(text) {
	return text.replace(/[&]/g, (match) => {
		if (match === "&") return "\\u0026";
		throw new Error(
			"escapeList met a match it does not know how to replace: the pattern and the characters it is given are no longer in sync."
		);
	});
}
const render = (items) => {
	const out = [escapeText(items[0]), escapeText(items[1])];
	for (const item of items) {
		const shown = escapeList(item);
		out.push(shown, shown.length);
	}
	return out.join();
};
const count = (items) => {
	let total = 0;
	const sizeOf = (item) => {
		const size = item.length;
		if (size > 2) total += size;
		return size;
	};
	for (const item of items) console.log(sizeOf(item));
	return total;
};
console.log(render(["a<b", "c&d"]), count(["ab", "abc"]));

```
