## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] ,[13,14] name[15,22] }[23,24] name[25,29] string[30,41|31,40]="./base.js" ;[41,42] export[43,49] function[50,58] name[59,64] ([64,65] name[65,73] )[73,74] {[75,76] return[78,84] name[85,89] .[89,90] name[90,93] ([93,94] name[94,98] ,[98,99] name[100,108] )[108,109] ;[109,110] }[111,112] export[113,119] function[120,128] name[129,137] ([137,138] name[138,146] )[146,147] {[148,149] name[151,158] ([158,159] {[159,160] name[161,168] ([168,169] )[169,170] {[171,172] name[173,181] =[182,183] num[184,185] ;[185,186] return[187,193] num[194,195] ;[195,196] }[197,198] }[199,200] )[200,201] ;[201,202] return[204,210] name[211,215] .[215,216] name[216,219] ([219,220] name[220,224] ,[224,225] name[226,234] )[234,235] ;[235,236] }[237,238] export[239,245] function[246,254] name[255,260] ([260,261] name[261,266] =[267,268] name[269,273] .[273,274] name[274,277] ([277,278] name[278,282] ,[282,283] name[284,289] )[289,290] ,[290,291] name[292,297] =[298,299] num[300,301] )[301,302] {[303,304] return[306,312] name[313,318] ;[318,319] }[320,321] export[322,328] function[329,337] name[338,347] ([347,348] name[348,359] )[359,360] {[361,362] return[364,370] name[371,375] .[375,376] name[376,379] ([379,380] name[380,384] ,[384,385] name[386,397] ([397,398] )[398,399] )[399,400] ;[400,401] }[402,403] export[405,411] function[412,420] name[421,429] ([429,430] name[430,438] )[438,439] {[440,441] return[443,449] name[450,454] .[454,455] name[455,458] ([458,459] name[459,463] ,[463,464] name[465,473] )[473,474] .[474,475] name[475,483] ([483,484] )[484,485] ;[485,486] }[487,488] end=489
```

## parses: tree

```
Program[0,489] sourceType="module"
  body[0]: ImportDeclaration[0,42]
    specifiers[0]: ImportSpecifier[9,13]
      imported: Identifier[9,13] name="base"
      local: Identifier[9,13] name="base"
    specifiers[1]: ImportSpecifier[15,22]
      imported: Identifier[15,22] name="setBase"
      local: Identifier[15,22] name="setBase"
    source: Literal[30,41] value="./base.js" raw="\"./base.js\""
  body[1]: ExportNamedDeclaration[43,112]
    declaration: FunctionDeclaration[50,112]
      id: Identifier[59,64] name="power"
      params: Identifier[65,73] name="exponent"
      body: BlockStatement[75,112]
        body: ReturnStatement[78,110]
          argument: CallExpression[85,109]
            callee: MemberExpression[85,93]
              object: Identifier[85,89] name="Math"
              property: Identifier[90,93] name="pow"
            arguments[0]: Identifier[94,98] name="base"
            arguments[1]: Identifier[100,108] name="exponent"
  body[2]: ExportNamedDeclaration[113,238]
    declaration: FunctionDeclaration[120,238]
      id: Identifier[129,137] name="captured"
      params: Identifier[138,146] name="exponent"
      body: BlockStatement[148,238]
        body[0]: ExpressionStatement[151,202]
          expression: CallExpression[151,201]
            callee: Identifier[151,158] name="setBase"
            arguments: ObjectExpression[159,200]
              properties: Property[161,198] method kind="init"
                key: Identifier[161,168] name="valueOf"
                value: FunctionExpression[168,198]
                  body: BlockStatement[171,198]
                    body[0]: ExpressionStatement[173,186]
                      expression: AssignmentExpression[173,185] operator="="
                        left: Identifier[173,181] name="exponent"
                        right: Literal[184,185] value=4 raw="4"
                    body[1]: ReturnStatement[187,196]
                      argument: Literal[194,195] value=2 raw="2"
        body[1]: ReturnStatement[204,236]
          argument: CallExpression[211,235]
            callee: MemberExpression[211,219]
              object: Identifier[211,215] name="Math"
              property: Identifier[216,219] name="pow"
            arguments[0]: Identifier[220,224] name="base"
            arguments[1]: Identifier[226,234] name="exponent"
  body[3]: ExportNamedDeclaration[239,321]
    declaration: FunctionDeclaration[246,321]
      id: Identifier[255,260] name="early"
      params[0]: AssignmentPattern[261,290]
        left: Identifier[261,266] name="first"
        right: CallExpression[269,290]
          callee: MemberExpression[269,277]
            object: Identifier[269,273] name="Math"
            property: Identifier[274,277] name="pow"
          arguments[0]: Identifier[278,282] name="base"
          arguments[1]: Identifier[284,289] name="later"
      params[1]: AssignmentPattern[292,301]
        left: Identifier[292,297] name="later"
        right: Literal[300,301] value=3 raw="3"
      body: BlockStatement[303,321]
        body: ReturnStatement[306,319]
          argument: Identifier[313,318] name="first"
  body[4]: ExportNamedDeclaration[322,403]
    declaration: FunctionDeclaration[329,403]
      id: Identifier[338,347] name="effectful"
      params: Identifier[348,359] name="getExponent"
      body: BlockStatement[361,403]
        body: ReturnStatement[364,401]
          argument: CallExpression[371,400]
            callee: MemberExpression[371,379]
              object: Identifier[371,375] name="Math"
              property: Identifier[376,379] name="pow"
            arguments[0]: Identifier[380,384] name="base"
            arguments[1]: CallExpression[386,399]
              callee: Identifier[386,397] name="getExponent"
  body[5]: ExportNamedDeclaration[405,488]
    declaration: FunctionDeclaration[412,488]
      id: Identifier[421,429] name="asString"
      params: Identifier[430,438] name="exponent"
      body: BlockStatement[440,488]
        body: ReturnStatement[443,486]
          argument: CallExpression[450,485]
            callee: MemberExpression[450,483]
              object: CallExpression[450,474]
                callee: MemberExpression[450,458]
                  object: Identifier[450,454] name="Math"
                  property: Identifier[455,458] name="pow"
                arguments[0]: Identifier[459,463] name="base"
                arguments[1]: Identifier[465,473] name="exponent"
              property: Identifier[475,483] name="toString"
```

## prints {"mode":"beautify"}: code

```
import { base, setBase } from "./base.js";
export function power(exponent) {
  return Math.pow(base, exponent);
}
export function captured(exponent) {
  setBase({
    valueOf() {
      exponent = 4;
      return 2;
    },
  });
  return Math.pow(base, exponent);
}
export function early(first = Math.pow(base, later), later = 3) {
  return first;
}
export function effectful(getExponent) {
  return Math.pow(base, getExponent());
}

export function asString(exponent) {
  return Math.pow(base, exponent).toString();
}
```

## prints {"mode":"minify"}: code

```
import{base,setBase}from"./base.js";export function power(exponent){return Math.pow(base,exponent)}export function captured(exponent){setBase({valueOf(){exponent=4;return 2}});return Math.pow(base,exponent)}export function early(first=Math.pow(base,later),later=3){return first}export function effectful(getExponent){return Math.pow(base,getExponent())}export function asString(exponent){return Math.pow(base,exponent).toString()}
```

## prints {"mode":"minify","module":true,"ecma":2020,"compress":{},"mangle":false}: code

```
import{base,setBase}from"./base.js";export function power(exponent){return(+base)**+exponent}export function captured(exponent){return setBase({valueOf:()=>(exponent=4,2)}),Math.pow(base,exponent)}export function early(first=Math.pow(base,later),later=3){return first}export function effectful(getExponent){return Math.pow(base,getExponent())}export function asString(exponent){return((+base)**+exponent).toString()}
```

## prints {"mode":"copy"}: code

```
import { base, setBase } from "./base.js";
export function power(exponent) {
	return Math.pow(base, exponent);
}
export function captured(exponent) {
	setBase({ valueOf() { exponent = 4; return 2; } });
	return Math.pow(base, exponent);
}
export function early(first = Math.pow(base, later), later = 3) {
	return first;
}
export function effectful(getExponent) {
	return Math.pow(base, getExponent());
}

export function asString(exponent) {
	return Math.pow(base, exponent).toString();
}

```
