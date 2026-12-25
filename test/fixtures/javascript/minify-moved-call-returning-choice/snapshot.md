## tokenizes: tokens

```
const[0,5] name[6,13] =[14,15] name[16,22] .[22,23] name[23,27] ([27,28] name[28,31] )[31,32] .[32,33] name[33,39] ([39,40] ([40,41] name[41,44] ,[44,45] name[46,49] )[49,50] =>[51,53] name[54,57] ,[57,58] {[59,60] }[60,61] )[61,62] ;[62,63] comment[64,88|66,86|64,66]/* function[89,97] name[98,107] ([107,108] )[108,109] {[110,111] }[111,112] comment[113,142|115,140|113,115]/* function[143,151] name[152,159] ([159,160] )[160,161] {[162,163] if[165,167] ([168,169] name[169,176] .[176,177] name[177,185] )[185,186] return[187,193] string[194,196|195,195]="" ;[196,197] return[199,205] `[206,207] template[207,207] ${[207,209] ([209,210] comment[210,225|212,223|210,212]/* new[226,229] name[230,234] ([234,235] )[235,236] )[236,237] .[237,238] name[238,249] ([249,250] )[250,251] }[251,252] template[252,253] `[253,254] ;[254,255] }[256,257] comment[258,272|260,270|258,260]/* function[273,281] name[282,292] ([292,293] name[293,297] ,[297,298] name[299,303] )[303,304] {[305,306] if[308,310] ([311,312] name[312,321] )[321,322] {[323,324] }[326,327] else[328,332] name[333,337] [[337,338] num[338,339] ][339,340] =[341,342] `[343,344] template[344,344] ${[344,346] name[346,353] ([353,354] )[354,355] }[355,356] template[356,356] ${[356,358] name[358,362] }[362,363] template[363,364] ${[364,366] name[366,370] [[370,371] num[371,372] ][372,373] }[373,374] template[374,374] `[374,375] ;[375,376] }[377,378] const[379,384] name[385,393] =[394,395] {[396,397] name[399,409] ,[409,410] name[412,422] :[422,423] {[424,425] comment[428,439|430,437|428,430]/* name[442,443] ([443,444] name[444,445] )[445,446] {[447,448] }[448,449] }[451,452] }[453,454] ;[454,455] export[456,462] const[463,468] name[469,475] =[476,477] ([478,479] name[479,483] )[483,484] =>[485,487] name[488,491] ([491,492] name[492,496] ,[496,497] name[498,506] )[506,507] ;[507,508] end=509
```

## parses: tree

```
Program[0,509] sourceType="module"
  body[0]: VariableDeclaration[0,63] kind="const"
    declarations: VariableDeclarator[6,62]
      id: Identifier[6,13] name="options"
      init: CallExpression[16,62]
        callee: MemberExpression[16,39]
          object: CallExpression[16,32]
            callee: MemberExpression[16,27]
              object: Identifier[16,22] name="Object"
              property: Identifier[23,27] name="keys"
            arguments: Identifier[28,31] name="env"
          property: Identifier[33,39] name="reduce"
        arguments[0]: ArrowFunctionExpression[40,57] expression
          params[0]: Identifier[41,44] name="all"
          params[1]: Identifier[46,49] name="key"
          body: Identifier[54,57] name="all"
        arguments[1]: ObjectExpression[59,61]
  body[1]: FunctionDeclaration[89,112]
    id: Identifier[98,107] name="useColors"
    body: BlockStatement[110,112]
  body[2]: FunctionDeclaration[143,257]
    id: Identifier[152,159] name="getDate"
    body: BlockStatement[162,257]
      body[0]: IfStatement[165,197]
        test: MemberExpression[169,185]
          object: Identifier[169,176] name="options"
          property: Identifier[177,185] name="hideDate"
        consequent: ReturnStatement[187,197]
          argument: Literal[194,196] raw="\"\""
      body[1]: ReturnStatement[199,255]
        argument: TemplateLiteral[206,254]
          quasis[0]: TemplateElement[207,207] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[252,253] value={"raw":" ","cooked":" "} tail
          expressions: CallExpression[209,251]
            callee: MemberExpression[209,249]
              object: NewExpression[226,236]
                callee: Identifier[230,234] name="Date"
              property: Identifier[238,249] name="toISOString"
  body[3]: FunctionDeclaration[273,378]
    id: Identifier[282,292] name="formatArgs"
    params[0]: Identifier[293,297] name="name"
    params[1]: Identifier[299,303] name="args"
    body: BlockStatement[305,378]
      body: IfStatement[308,376]
        test: Identifier[312,321] name="useColors"
        consequent: BlockStatement[323,327]
        alternate: ExpressionStatement[333,376]
          expression: AssignmentExpression[333,375] operator="="
            left: MemberExpression[333,340] computed
              object: Identifier[333,337] name="args"
              property: Literal[338,339] value=0 raw="0"
            right: TemplateLiteral[343,375]
              quasis[0]: TemplateElement[344,344] value={"raw":"","cooked":""}
              quasis[1]: TemplateElement[356,356] value={"raw":"","cooked":""}
              quasis[2]: TemplateElement[363,364] value={"raw":" ","cooked":" "}
              quasis[3]: TemplateElement[374,374] value={"raw":"","cooked":""} tail
              expressions[0]: CallExpression[346,355]
                callee: Identifier[346,353] name="getDate"
              expressions[1]: Identifier[358,362] name="name"
              expressions[2]: MemberExpression[366,373] computed
                object: Identifier[366,370] name="args"
                property: Literal[371,372] value=0 raw="0"
  body[4]: VariableDeclaration[379,455] kind="const"
    declarations: VariableDeclarator[385,454]
      id: Identifier[385,393] name="defaults"
      init: ObjectExpression[396,454]
        properties[0]: Property[399,409] shorthand kind="init"
          key: Identifier[399,409] name="formatArgs"
          value: Identifier[399,409] name="formatArgs"
        properties[1]: Property[412,452] kind="init"
          key: Identifier[412,422] name="formatters"
          value: ObjectExpression[424,452]
            properties: Property[442,449] method kind="init"
              key: Identifier[442,443] name="O"
              value: FunctionExpression[443,449]
                params: Identifier[444,445] name="v"
                body: BlockStatement[447,449]
  body[5]: ExportNamedDeclaration[456,508]
    declaration: VariableDeclaration[463,508] kind="const"
      declarations: VariableDeclarator[469,507]
        id: Identifier[469,475] name="create"
        init: ArrowFunctionExpression[478,507] expression
          params: Identifier[479,483] name="name"
          body: CallExpression[488,507]
            callee: Identifier[488,491] name="run"
            arguments[0]: Identifier[492,496] name="name"
            arguments[1]: Identifier[498,506] name="defaults"
```

## prints {"mode":"beautify"}: code

```
const options = Object.keys(env).reduce((all, key) => all, {});
function useColors() {}
function getDate() {
  if (options.hideDate) return "";
  return `${(new Date()).toISOString()} `;
}
function formatArgs(name, args) {
  if (useColors) {} else args[0] = `${getDate()}${name} ${args[0]}`;
}
const defaults = {
  formatArgs: formatArgs,
  formatters: {
    O(v) {},
  },
};
export const create = (name) => run(name, defaults);
```

## prints {"mode":"minify"}: code

```
const options=Object.keys(env).reduce((all,key)=>all,{});function useColors(){}function getDate(){if(options.hideDate)return"";return`${(new Date).toISOString()} `}function formatArgs(name,args){if(useColors){}else args[0]=`${getDate()}${name} ${args[0]}`}const defaults={formatArgs:formatArgs,formatters:{O(v){}}};export const create=name=>run(name,defaults);
```

## prints {"mode":"minify","sourceType":"module","ecma":2020,"compress":{},"mangle":true}: code

```
let t=Object.keys(env).reduce((t,e)=>t,{});function e(){}let n={formatArgs:function(n,r){e||(r[0]=`${t.hideDate?``:`${(new Date).toISOString()} `}${n} ${r[0]}`)},formatters:{O(t){}}};export const create=t=>run(t,n);
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":false}: code

```
let options=Object.keys(env).reduce((all,key)=>all,{});function useColors(){}let defaults={formatArgs:function(name,args){useColors||(args[0]=`${options.hideDate?"":`${(new Date).toISOString()} `}${name} ${args[0]}`)},formatters:{O(v){}}};export const create=name=>run(name,defaults);
```

## prints {"mode":"copy"}: code

```
const options = Object.keys(env).reduce((all, key) => all, {});
/** Whether to color. */
function useColors() {}
/** The date, where shown. */
function getDate() {
	if (options.hideDate) return "";
	return `${(/* @__PURE__ */ new Date()).toISOString()} `;
}
/** Colors. */
function formatArgs(name, args) {
	if (useColors) {
	} else args[0] = `${getDate()}${name} ${args[0]}`;
}
const defaults = {
	formatArgs,
	formatters: {
		/** One. */
		O(v) {}
	}
};
export const create = (name) => run(name, defaults);

```
