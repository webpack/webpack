## tokenizes: tokens

```
([0,1] ([1,2] )[2,3] =>[4,6] {[7,8] const[10,15] name[16,19] =[20,21] ([22,23] )[23,24] =>[25,27] name[28,32] ([32,33] num[33,35] )[35,36] ;[36,37] function[39,47] name[48,52] ([52,53] name[53,58] )[58,59] {[60,61] return[64,70] name[71,76] ;[76,77] }[79,80] const[82,87] name[88,93] =[94,95] `[96,97] template[97,102] ${[102,104] name[104,107] ([107,108] )[108,109] }[109,110] template[110,112] `[112,113] ,[113,114] name[115,121] =[122,123] `[124,125] template[125,130] ${[130,132] name[132,135] ([135,136] )[136,137] }[137,138] template[138,140] `[140,141] ;[141,142] name[144,151] .[151,152] name[152,155] ([155,156] name[156,161] ,[161,162] name[163,169] )[169,170] ;[170,171] }[172,173] )[173,174] ([174,175] )[175,176] ;[176,177] ([178,179] ([179,180] )[180,181] =>[182,184] {[185,186] const[188,193] name[194,204] =[205,206] ([207,208] )[208,209] =>[210,212] name[213,219] ([219,220] name[220,224] ([224,225] num[225,227] )[227,228] )[228,229] ;[229,230] function[232,240] name[241,245] ([245,246] name[246,251] )[251,252] {[253,254] return[257,263] name[264,269] ;[269,270] }[272,273] const[275,280] name[281,286] =[287,288] `[289,290] template[290,295] ${[295,297] name[297,307] ([307,308] )[308,309] }[309,310] template[310,312] `[312,313] ,[313,314] name[315,321] =[322,323] `[324,325] template[325,330] ${[330,332] name[332,342] ([342,343] )[343,344] }[344,345] template[345,347] `[347,348] ;[348,349] name[351,358] .[358,359] name[359,362] ([362,363] name[363,368] ,[368,369] name[370,376] )[376,377] ;[377,378] }[379,380] )[380,381] ([381,382] )[382,383] ;[383,384] end=385
```

## parses: tree

```
Program[0,385] sourceType="module"
  body[0]: ExpressionStatement[0,177]
    expression: CallExpression[0,176]
      callee: ArrowFunctionExpression[1,173]
        body: BlockStatement[7,173]
          body[0]: VariableDeclaration[10,37] kind="const"
            declarations: VariableDeclarator[16,36]
              id: Identifier[16,19] name="get"
              init: ArrowFunctionExpression[22,36] expression
                body: CallExpression[28,36]
                  callee: Identifier[28,32] name="pass"
                  arguments: Literal[33,35] value=12 raw="12"
          body[1]: FunctionDeclaration[39,80]
            id: Identifier[48,52] name="pass"
            params: Identifier[53,58] name="value"
            body: BlockStatement[60,80]
              body: ReturnStatement[64,77]
                argument: Identifier[71,76] name="value"
          body[2]: VariableDeclaration[82,142] kind="const"
            declarations[0]: VariableDeclarator[88,113]
              id: Identifier[88,93] name="first"
              init: TemplateLiteral[96,113]
                quasis[0]: TemplateElement[97,102] value={"raw":"item-","cooked":"item-"}
                quasis[1]: TemplateElement[110,112] value={"raw":"-a","cooked":"-a"} tail
                expressions: CallExpression[104,109]
                  callee: Identifier[104,107] name="get"
            declarations[1]: VariableDeclarator[115,141]
              id: Identifier[115,121] name="second"
              init: TemplateLiteral[124,141]
                quasis[0]: TemplateElement[125,130] value={"raw":"item-","cooked":"item-"}
                quasis[1]: TemplateElement[138,140] value={"raw":"-b","cooked":"-b"} tail
                expressions: CallExpression[132,137]
                  callee: Identifier[132,135] name="get"
          body[3]: ExpressionStatement[144,171]
            expression: CallExpression[144,170]
              callee: MemberExpression[144,155]
                object: Identifier[144,151] name="console"
                property: Identifier[152,155] name="log"
              arguments[0]: Identifier[156,161] name="first"
              arguments[1]: Identifier[163,169] name="second"
  body[1]: ExpressionStatement[178,384]
    expression: CallExpression[178,383]
      callee: ArrowFunctionExpression[179,380]
        body: BlockStatement[185,380]
          body[0]: VariableDeclaration[188,230] kind="const"
            declarations: VariableDeclarator[194,229]
              id: Identifier[194,204] name="getPattern"
              init: ArrowFunctionExpression[207,229] expression
                body: CallExpression[213,229]
                  callee: Identifier[213,219] name="RegExp"
                  arguments: CallExpression[220,228]
                    callee: Identifier[220,224] name="pass"
                    arguments: Literal[225,227] value=12 raw="12"
          body[1]: FunctionDeclaration[232,273]
            id: Identifier[241,245] name="pass"
            params: Identifier[246,251] name="value"
            body: BlockStatement[253,273]
              body: ReturnStatement[257,270]
                argument: Identifier[264,269] name="value"
          body[2]: VariableDeclaration[275,349] kind="const"
            declarations[0]: VariableDeclarator[281,313]
              id: Identifier[281,286] name="first"
              init: TemplateLiteral[289,313]
                quasis[0]: TemplateElement[290,295] value={"raw":"item-","cooked":"item-"}
                quasis[1]: TemplateElement[310,312] value={"raw":"-a","cooked":"-a"} tail
                expressions: CallExpression[297,309]
                  callee: Identifier[297,307] name="getPattern"
            declarations[1]: VariableDeclarator[315,348]
              id: Identifier[315,321] name="second"
              init: TemplateLiteral[324,348]
                quasis[0]: TemplateElement[325,330] value={"raw":"item-","cooked":"item-"}
                quasis[1]: TemplateElement[345,347] value={"raw":"-b","cooked":"-b"} tail
                expressions: CallExpression[332,344]
                  callee: Identifier[332,342] name="getPattern"
          body[3]: ExpressionStatement[351,378]
            expression: CallExpression[351,377]
              callee: MemberExpression[351,362]
                object: Identifier[351,358] name="console"
                property: Identifier[359,362] name="log"
              arguments[0]: Identifier[363,368] name="first"
              arguments[1]: Identifier[370,376] name="second"
```

## prints {"mode":"beautify"}: code

```
(
  () => {
    const get = () => pass(12);
    function pass(value) {
      return value;
    }
    const first = `item-${get()}-a`, second = `item-${get()}-b`;
    console.log(first, second);
  }
)();
(
  () => {
    const getPattern = () => RegExp(pass(12));
    function pass(value) {
      return value;
    }
    const first = `item-${getPattern()}-a`, second = `item-${getPattern()}-b`;
    console.log(first, second);
  }
)();
```

## prints {"mode":"minify"}: code

```
(()=>{const get=()=>pass(12);function pass(value){return value}const first=`item-${get()}-a`,second=`item-${get()}-b`;console.log(first,second)})();(()=>{const getPattern=()=>RegExp(pass(12));function pass(value){return value}const first=`item-${getPattern()}-a`,second=`item-${getPattern()}-b`;console.log(first,second)})();
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
console.log("item-12-a","item-12-b"),console.log(`item-${RegExp(12)}-a`,`item-${RegExp(12)}-b`);
```

## prints {"mode":"copy"}: code

```
(() => {
	const get = () => pass(12);
	function pass(value) {
		return value;
	}
	const first = `item-${get()}-a`, second = `item-${get()}-b`;
	console.log(first, second);
})();
(() => {
	const getPattern = () => RegExp(pass(12));
	function pass(value) {
		return value;
	}
	const first = `item-${getPattern()}-a`, second = `item-${getPattern()}-b`;
	console.log(first, second);
})();

```
