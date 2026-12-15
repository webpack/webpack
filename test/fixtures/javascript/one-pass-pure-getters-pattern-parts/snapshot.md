## tokenizes: tokens

```
function[0,8] name[9,13] ([13,14] {[14,15] name[16,20] ,[20,21] name[22,28] ,[28,29] name[30,38] =[39,40] name[41,48] .[48,49] name[49,52] ([52,53] string[53,62|54,61]="default" )[62,63] }[64,65] )[65,66] {[67,68] name[70,77] .[77,78] name[78,81] ([81,82] name[82,86] )[86,87] ;[87,88] }[89,90] name[91,95] ([95,96] {[96,97] name[98,102] :[102,103] num[104,105] ,[105,106] name[107,113] :[113,114] num[115,116] }[117,118] )[118,119] ;[119,120] function[121,129] name[130,134] ([134,135] name[135,141] )[141,142] {[143,144] name[146,149] {[150,151] name[152,153] ,[153,154] name[155,156] }[157,158] =[159,160] name[161,167] ;[167,168] name[170,177] .[177,178] name[178,181] ([181,182] name[182,183] )[183,184] ;[184,185] const[187,192] {[193,194] name[195,196] ,[196,197] ...[198,201] name[201,205] }[206,207] =[208,209] name[210,216] ;[216,217] name[219,226] .[226,227] name[227,230] ([230,231] name[231,235] )[235,236] ;[236,237] var[239,242] {[243,244] name[245,246] :[246,247] {[248,249] name[250,251] }[252,253] =[254,255] {[256,257] }[257,258] }[259,260] =[261,262] name[263,269] ;[269,270] }[271,272] name[273,277] ([277,278] {[278,279] name[280,281] :[281,282] num[283,284] ,[284,285] name[286,287] :[287,288] num[289,290] ,[290,291] name[292,293] :[293,294] num[295,296] ,[296,297] name[298,299] :[299,300] {[301,302] name[303,304] :[304,305] num[306,307] }[308,309] }[310,311] )[311,312] ;[312,313] try[314,317] {[318,319] name[321,324] {[325,326] name[327,328] }[329,330] =[331,332] null[333,337] ;[337,338] }[339,340] catch[341,346] ([347,348] name[348,349] )[349,350] {[351,352] name[354,361] .[361,362] name[362,365] ([365,366] string[366,374|367,373]="throws" )[374,375] ;[375,376] }[377,378] end=379
```

## parses: tree

```
Program[0,379] sourceType="module"
  body[0]: FunctionDeclaration[0,90]
    id: Identifier[9,13] name="take"
    params: ObjectPattern[14,65]
      properties[0]: Property[16,20] shorthand kind="init"
        key: Identifier[16,20] name="used"
        value: Identifier[16,20] name="used"
      properties[1]: Property[22,28] shorthand kind="init"
        key: Identifier[22,28] name="unused"
        value: Identifier[22,28] name="unused"
      properties[2]: Property[30,63] shorthand kind="init"
        key: Identifier[30,38] name="fallback"
        value: AssignmentPattern[30,63]
          left: Identifier[30,38] name="fallback"
          right: CallExpression[41,63]
            callee: MemberExpression[41,52]
              object: Identifier[41,48] name="console"
              property: Identifier[49,52] name="log"
            arguments: Literal[53,62] value="default" raw="\"default\""
    body: BlockStatement[67,90]
      body: ExpressionStatement[70,88]
        expression: CallExpression[70,87]
          callee: MemberExpression[70,81]
            object: Identifier[70,77] name="console"
            property: Identifier[78,81] name="log"
          arguments: Identifier[82,86] name="used"
  body[1]: ExpressionStatement[91,120]
    expression: CallExpression[91,119]
      callee: Identifier[91,95] name="take"
      arguments: ObjectExpression[96,118]
        properties[0]: Property[98,105] kind="init"
          key: Identifier[98,102] name="used"
          value: Literal[104,105] value=1 raw="1"
        properties[1]: Property[107,116] kind="init"
          key: Identifier[107,113] name="unused"
          value: Literal[115,116] value=2 raw="2"
  body[2]: FunctionDeclaration[121,272]
    id: Identifier[130,134] name="pick"
    params: Identifier[135,141] name="object"
    body: BlockStatement[143,272]
      body[0]: VariableDeclaration[146,168] kind="let"
        declarations: VariableDeclarator[150,167]
          id: ObjectPattern[150,158]
            properties[0]: Property[152,153] shorthand kind="init"
              key: Identifier[152,153] name="a"
              value: Identifier[152,153] name="a"
            properties[1]: Property[155,156] shorthand kind="init"
              key: Identifier[155,156] name="b"
              value: Identifier[155,156] name="b"
          init: Identifier[161,167] name="object"
      body[1]: ExpressionStatement[170,185]
        expression: CallExpression[170,184]
          callee: MemberExpression[170,181]
            object: Identifier[170,177] name="console"
            property: Identifier[178,181] name="log"
          arguments: Identifier[182,183] name="b"
      body[2]: VariableDeclaration[187,217] kind="const"
        declarations: VariableDeclarator[193,216]
          id: ObjectPattern[193,207]
            properties[0]: Property[195,196] shorthand kind="init"
              key: Identifier[195,196] name="c"
              value: Identifier[195,196] name="c"
            properties[1]: RestElement[198,205]
              argument: Identifier[201,205] name="rest"
          init: Identifier[210,216] name="object"
      body[3]: ExpressionStatement[219,237]
        expression: CallExpression[219,236]
          callee: MemberExpression[219,230]
            object: Identifier[219,226] name="console"
            property: Identifier[227,230] name="log"
          arguments: Identifier[231,235] name="rest"
      body[4]: VariableDeclaration[239,270] kind="var"
        declarations: VariableDeclarator[243,269]
          id: ObjectPattern[243,260]
            properties: Property[245,258] kind="init"
              key: Identifier[245,246] name="d"
              value: AssignmentPattern[248,258]
                left: ObjectPattern[248,253]
                  properties: Property[250,251] shorthand kind="init"
                    key: Identifier[250,251] name="e"
                    value: Identifier[250,251] name="e"
                right: ObjectExpression[256,258]
          init: Identifier[263,269] name="object"
  body[3]: ExpressionStatement[273,313]
    expression: CallExpression[273,312]
      callee: Identifier[273,277] name="pick"
      arguments: ObjectExpression[278,311]
        properties[0]: Property[280,284] kind="init"
          key: Identifier[280,281] name="a"
          value: Literal[283,284] value=1 raw="1"
        properties[1]: Property[286,290] kind="init"
          key: Identifier[286,287] name="b"
          value: Literal[289,290] value=2 raw="2"
        properties[2]: Property[292,296] kind="init"
          key: Identifier[292,293] name="c"
          value: Literal[295,296] value=3 raw="3"
        properties[3]: Property[298,309] kind="init"
          key: Identifier[298,299] name="d"
          value: ObjectExpression[301,309]
            properties: Property[303,307] kind="init"
              key: Identifier[303,304] name="e"
              value: Literal[306,307] value=4 raw="4"
  body[4]: TryStatement[314,378]
    block: BlockStatement[318,340]
      body: VariableDeclaration[321,338] kind="let"
        declarations: VariableDeclarator[325,337]
          id: ObjectPattern[325,330]
            properties: Property[327,328] shorthand kind="init"
              key: Identifier[327,328] name="f"
              value: Identifier[327,328] name="f"
          init: Literal[333,337] raw="null"
    handler: CatchClause[341,378]
      param: Identifier[348,349] name="e"
      body: BlockStatement[351,378]
        body: ExpressionStatement[354,376]
          expression: CallExpression[354,375]
            callee: MemberExpression[354,365]
              object: Identifier[354,361] name="console"
              property: Identifier[362,365] name="log"
            arguments: Literal[366,374] value="throws" raw="\"throws\""
```

## prints {"mode":"beautify"}: code

```
function take({ used, unused, fallback = console.log("default") }) {
  console.log(used);
}
take({ used: 1, unused: 2 });
function pick(object) {
  let { a, b } = object;
  console.log(b);
  const { c, ...rest } = object;
  console.log(rest);
  var { d: { e } = {} } = object;
}
pick({ a: 1, b: 2, c: 3, d: { e: 4 } });
try {
  let { f } = null;
} catch (e) {
  console.log("throws");
}
```

## prints {"mode":"minify"}: code

```
function take({used,unused,fallback=console.log("default")}){console.log(used)}take({used:1,unused:2});function pick(object){let{a,b}=object;console.log(b);const{c,...rest}=object;console.log(rest);var{d:{e}={}}=object}pick({a:1,b:2,c:3,d:{e:4}});try{let{f}=null}catch(e){console.log("throws")}
```

## prints {"mode":"minify","compress":{"toplevel":true,"pure_getters":true},"mangle":false}: code

```
(function({used,fallback=console.log("default")}){console.log(used)})({used:1,unused:2});(function(object){let{b}=object;console.log(b);let{c,...rest}=object;console.log(rest);var{d:{}={}}=object})({a:1,b:2,c:3,d:{e:4}});try{let{}=null}catch(e){console.log("throws")}
```

## prints {"mode":"minify","compress":{"pure_getters":true},"mangle":false}: code

```
function take({used,fallback=console.log("default")}){console.log(used)}take({used:1,unused:2});function pick(object){let{b}=object;console.log(b);let{c,...rest}=object;console.log(rest);var{d:{}={}}=object}pick({a:1,b:2,c:3,d:{e:4}});try{let{}=null}catch(e){console.log("throws")}
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function take({used,unused,fallback=console.log("default")}){console.log(used)}take({used:1,unused:2});function pick(object){let{a,b}=object;console.log(b);let{c,...rest}=object;console.log(rest);var{d:{e}={}}=object}pick({a:1,b:2,c:3,d:{e:4}});try{let{f}=null}catch(e){console.log("throws")}
```

## prints {"mode":"copy"}: code

```
function take({ used, unused, fallback = console.log("default") }) {
	console.log(used);
}
take({ used: 1, unused: 2 });
function pick(object) {
	let { a, b } = object;
	console.log(b);
	const { c, ...rest } = object;
	console.log(rest);
	var { d: { e } = {} } = object;
}
pick({ a: 1, b: 2, c: 3, d: { e: 4 } });
try {
	let { f } = null;
} catch (e) {
	console.log("throws");
}

```
