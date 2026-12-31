## tokenizes: tokens

```
comment[0,19|2,19|0,2]#! import[20,26] name[27,28] ,[28,29] {[30,31] string[32,35|33,34]="c" name[36,38] name[39,40] }[41,42] name[43,47] string[48,53|49,52]="./a" ;[53,54] comment[55,73|57,73|55,57]// comment[74,102|76,100|74,76]/* export[103,109] *[110,111] name[112,114] name[115,117] name[118,122] string[123,128|124,127]="./b" ;[128,129] const[130,135] name[136,137] =[138,139] regexp[140,148|141,146|147,148]=/['"`]/g .[148,149] name[149,153] ([153,154] name[154,155] )[155,156] /[157,158] num[159,160] ;[160,161] const[162,167] name[168,169] =[170,171] `[172,173] template[173,173] ${[173,175] {[175,176] name[177,178] :[178,179] string[180,183|181,182]="}" }[184,185] .[185,186] name[186,187] }[187,188] template[188,188] ${[188,190] `[190,191] template[191,191] ${[191,193] import[193,199] ([199,200] string[200,205|201,204]="./c" )[205,206] }[206,207] template[207,207] `[207,208] }[208,209] template[209,209] `[209,210] ;[210,211] if[212,214] ([215,216] name[216,217] )[217,218] regexp[219,222|220,221]=/"/ .[222,223] name[223,227] ([227,228] name[228,229] )[229,230] ;[230,231] export[232,238] {[239,240] name[241,242] }[243,244] name[245,249] string[250,255|251,254]="./d" with[256,260] {[261,262] name[263,267] :[267,268] string[269,275|270,274]="json" }[276,277] ;[277,278] const[279,284] name[285,286] =[287,288] name[289,294] ([295,296] )[296,297] =>[298,300] ([301,302] name[302,307] import[308,314] ([314,315] string[315,320|316,319]="./e" )[320,321] )[321,322] .[322,323] default[323,330] ;[330,331] export[332,338] default[339,346] class[347,352] {[353,354] import[355,361] ([361,362] )[362,363] {[364,365] }[365,366] export[367,373] ([373,374] )[374,375] {[376,377] }[377,378] }[379,380] end=380
```

## parses: tree

```
Program[0,380] sourceType="module"
  body[0]: ImportDeclaration[20,54]
    specifiers[0]: ImportDefaultSpecifier[27,28]
      local: Identifier[27,28] name="a"
    specifiers[1]: ImportSpecifier[32,40]
      imported: Literal[32,35] value="c" raw="\"c\""
      local: Identifier[39,40] name="b"
    source: Literal[48,53] value="./a" raw="\"./a\""
  body[1]: ExportAllDeclaration[103,129]
    exported: Identifier[115,117] name="ns"
    source: Literal[123,128] value="./b" raw="\"./b\""
  body[2]: VariableDeclaration[130,161] kind="const"
    declarations: VariableDeclarator[136,160]
      id: Identifier[136,137] name="r"
      init: BinaryExpression[140,160] operator="/"
        left: CallExpression[140,156]
          callee: MemberExpression[140,153]
            object: Literal[140,148] raw="/['\"`]/g"
            property: Identifier[149,153] name="test"
          arguments: Identifier[154,155] name="a"
        right: Literal[159,160] value=2 raw="2"
  body[3]: VariableDeclaration[162,211] kind="const"
    declarations: VariableDeclarator[168,210]
      id: Identifier[168,169] name="t"
      init: TemplateLiteral[172,210]
        quasis[0]: TemplateElement[173,173] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[188,188] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[209,209] value={"raw":"","cooked":""} tail
        expressions[0]: MemberExpression[175,187]
          object: ObjectExpression[175,185]
            properties: Property[177,183] kind="init"
              key: Identifier[177,178] name="x"
              value: Literal[180,183] value="}" raw="\"}\""
          property: Identifier[186,187] name="x"
        expressions[1]: TemplateLiteral[190,208]
          quasis[0]: TemplateElement[191,191] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[207,207] value={"raw":"","cooked":""} tail
          expressions: ImportExpression[193,206]
            source: Literal[200,205] value="./c" raw="\"./c\""
  body[4]: IfStatement[212,231]
    test: Identifier[216,217] name="a"
    consequent: ExpressionStatement[219,231]
      expression: CallExpression[219,230]
        callee: MemberExpression[219,227]
          object: Literal[219,222] raw="/\"/"
          property: Identifier[223,227] name="test"
        arguments: Identifier[228,229] name="b"
  body[5]: ExportNamedDeclaration[232,278]
    specifiers: ExportSpecifier[241,242]
      local: Identifier[241,242] name="d"
      exported: Identifier[241,242] name="d"
    source: Literal[250,255] value="./d" raw="\"./d\""
    attributes: ImportAttribute[263,275]
      key: Identifier[263,267] name="type"
      value: Literal[269,275] value="json" raw="\"json\""
  body[6]: VariableDeclaration[279,331] kind="const"
    declarations: VariableDeclarator[285,330]
      id: Identifier[285,286] name="f"
      init: ArrowFunctionExpression[289,330] expression async
        body: MemberExpression[301,330]
          object: AwaitExpression[302,321]
            argument: ImportExpression[308,321]
              source: Literal[315,320] value="./e" raw="\"./e\""
          property: Identifier[323,330] name="default"
  body[7]: ExportDefaultDeclaration[332,380]
    declaration: ClassDeclaration[347,380]
      body: ClassBody[353,380]
        body[0]: MethodDefinition[355,366] kind="method"
          key: Identifier[355,361] name="import"
          value: FunctionExpression[361,366]
            body: BlockStatement[364,366]
        body[1]: MethodDefinition[367,378] kind="method"
          key: Identifier[367,373] name="export"
          value: FunctionExpression[373,378]
            body: BlockStatement[376,378]
```

## prints {"mode":"beautify"}: code

```
#!/usr/bin/env node
import a, { "c" as b } from "./a";
export * as ns from "./b";
const r = /['"`]/g.test(a) / 2;
const t = `${{ x: "}" }.x}${`${import("./c")}`}`;
if (a) /"/.test(b);
export { d } from "./d" with { type: "json" };
const f = async () => (await import("./e")).default;
export default class {
  import() {}
  export() {}
}
```

## prints {"mode":"minify"}: code

```
#!/usr/bin/env node
import a,{"c"as b}from"./a";export*as ns from"./b";const r=/['"`]/g.test(a)/2;const t=`${{x:"}"}.x}${`${import("./c")}`}`;if(a)/"/.test(b);export{d}from"./d"with{type:"json"};const f=async()=>(await import("./e")).default;export default class{import(){}export(){}}
```

## prints {"mode":"copy"}: code

```
#!/usr/bin/env node
import a, { "c" as b } from "./a"; // import "./nope"
/* export * from "./nope" */ export * as ns from "./b";
const r = /['"`]/g.test(a) / 2;
const t = `${{ x: "}" }.x}${`${import("./c")}`}`;
if (a) /"/.test(b);
export { d } from "./d" with { type: "json" };
const f = async () => (await import("./e")).default;
export default class { import() {} export() {} }
```
