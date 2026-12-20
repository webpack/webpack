## tokenizes: tokens

```
function[0,8] name[9,16] ([16,17] name[17,22] )[22,23] {[24,25] return[27,33] typeof[34,40] name[41,46] ==/!=/===/!==[47,50] string[51,62|52,61]="undefined" ||[63,65] name[66,71] ==/!=/===/!==[72,75] null[76,80] ;[80,81] }[82,83] function[84,92] name[93,100] ([100,101] name[101,106] )[106,107] {[108,109] return[111,117] null[118,122] ==/!=/===/!==[123,126] name[127,132] &&[133,135] string[136,147|137,146]="undefined" ==/!=/===/!==[148,150] typeof[151,157] name[158,163] ;[163,164] }[165,166] function[167,175] name[176,183] ([183,184] name[184,189] )[189,190] {[191,192] if[194,196] ([197,198] typeof[198,204] name[205,210] ==/!=/===/!==[211,214] string[215,226|216,225]="undefined" &&[227,229] name[230,235] ==/!=/===/!==[236,239] null[240,244] )[244,245] return[246,252] name[253,258] .[258,259] name[259,265] ;[265,266] return[268,274] +/-[275,276] num[276,277] ;[277,278] }[279,280] function[281,289] name[290,300] ([300,301] )[301,302] {[303,304] return[306,312] typeof[313,319] name[320,339] ==/!=/===/!==[340,343] string[344,355|345,354]="undefined" ||[356,358] name[359,378] ==/!=/===/!==[379,382] null[383,387] ;[387,388] }[389,390] var[391,394] name[395,401] =[402,403] [[404,405] name[405,414] ,[414,415] null[416,420] ,[420,421] num[422,423] ,[423,424] string[425,427|426,426]="" ,[427,428] string[429,434|430,433]="set" ][434,435] ;[435,436] name[437,444] .[444,445] name[445,448] ([448,449] name[449,455] .[455,456] name[456,459] ([459,460] name[460,467] )[467,468] ,[468,469] name[470,476] .[476,477] name[477,480] ([480,481] name[481,488] )[488,489] ,[489,490] name[491,497] .[497,498] name[498,501] ([501,502] name[502,509] )[509,510] ,[510,511] name[512,522] ([522,523] )[523,524] )[524,525] ;[525,526] end=527
```

## parses: tree

```
Program[0,527] sourceType="module"
  body[0]: FunctionDeclaration[0,83]
    id: Identifier[9,16] name="missing"
    params: Identifier[17,22] name="value"
    body: BlockStatement[24,83]
      body: ReturnStatement[27,81]
        argument: LogicalExpression[34,80] operator="||"
          left: BinaryExpression[34,62] operator="==="
            left: UnaryExpression[34,46] prefix operator="typeof"
              argument: Identifier[41,46] name="value"
            right: Literal[51,62] value="undefined" raw="\"undefined\""
          right: BinaryExpression[66,80] operator="==="
            left: Identifier[66,71] name="value"
            right: Literal[76,80] raw="null"
  body[1]: FunctionDeclaration[84,166]
    id: Identifier[93,100] name="present"
    params: Identifier[101,106] name="value"
    body: BlockStatement[108,166]
      body: ReturnStatement[111,164]
        argument: LogicalExpression[118,163] operator="&&"
          left: BinaryExpression[118,132] operator="!=="
            left: Literal[118,122] raw="null"
            right: Identifier[127,132] name="value"
          right: BinaryExpression[136,163] operator="!="
            left: Literal[136,147] value="undefined" raw="\"undefined\""
            right: UnaryExpression[151,163] prefix operator="typeof"
              argument: Identifier[158,163] name="value"
  body[2]: FunctionDeclaration[167,280]
    id: Identifier[176,183] name="guarded"
    params: Identifier[184,189] name="value"
    body: BlockStatement[191,280]
      body[0]: IfStatement[194,266]
        test: LogicalExpression[198,244] operator="&&"
          left: BinaryExpression[198,226] operator="!=="
            left: UnaryExpression[198,210] prefix operator="typeof"
              argument: Identifier[205,210] name="value"
            right: Literal[215,226] value="undefined" raw="\"undefined\""
          right: BinaryExpression[230,244] operator="!=="
            left: Identifier[230,235] name="value"
            right: Literal[240,244] raw="null"
        consequent: ReturnStatement[246,266]
          argument: MemberExpression[253,265]
            object: Identifier[253,258] name="value"
            property: Identifier[259,265] name="length"
      body[1]: ReturnStatement[268,278]
        argument: UnaryExpression[275,277] prefix operator="-"
          argument: Literal[276,277] value=1 raw="1"
  body[3]: FunctionDeclaration[281,390]
    id: Identifier[290,300] name="undeclared"
    body: BlockStatement[303,390]
      body: ReturnStatement[306,388]
        argument: LogicalExpression[313,387] operator="||"
          left: BinaryExpression[313,355] operator="==="
            left: UnaryExpression[313,339] prefix operator="typeof"
              argument: Identifier[320,339] name="notDeclaredAnywhere"
            right: Literal[344,355] value="undefined" raw="\"undefined\""
          right: BinaryExpression[359,387] operator="==="
            left: Identifier[359,378] name="notDeclaredAnywhere"
            right: Literal[383,387] raw="null"
  body[4]: VariableDeclaration[391,436] kind="var"
    declarations: VariableDeclarator[395,435]
      id: Identifier[395,401] name="values"
      init: ArrayExpression[404,435]
        elements[0]: Identifier[405,414] name="undefined"
        elements[1]: Literal[416,420] raw="null"
        elements[2]: Literal[422,423] value=0 raw="0"
        elements[3]: Literal[425,427] raw="\"\""
        elements[4]: Literal[429,434] value="set" raw="\"set\""
  body[5]: ExpressionStatement[437,526]
    expression: CallExpression[437,525]
      callee: MemberExpression[437,448]
        object: Identifier[437,444] name="console"
        property: Identifier[445,448] name="log"
      arguments[0]: CallExpression[449,468]
        callee: MemberExpression[449,459]
          object: Identifier[449,455] name="values"
          property: Identifier[456,459] name="map"
        arguments: Identifier[460,467] name="missing"
      arguments[1]: CallExpression[470,489]
        callee: MemberExpression[470,480]
          object: Identifier[470,476] name="values"
          property: Identifier[477,480] name="map"
        arguments: Identifier[481,488] name="present"
      arguments[2]: CallExpression[491,510]
        callee: MemberExpression[491,501]
          object: Identifier[491,497] name="values"
          property: Identifier[498,501] name="map"
        arguments: Identifier[502,509] name="guarded"
      arguments[3]: CallExpression[512,524]
        callee: Identifier[512,522] name="undeclared"
```

## prints {"mode":"beautify"}: code

```
function missing(value) {
  return typeof value === "undefined" || value === null;
}
function present(value) {
  return null !== value && "undefined" != typeof value;
}
function guarded(value) {
  if (typeof value !== "undefined" && value !== null) return value.length;
  return -1;
}
function undeclared() {
  return typeof notDeclaredAnywhere === "undefined" ||
    notDeclaredAnywhere === null;
}
var values = [undefined, null, 0, "", "set"];
console.log(
  values.map(missing),
  values.map(present),
  values.map(guarded),
  undeclared()
);
```

## prints {"mode":"minify"}: code

```
function missing(value){return typeof value==="undefined"||value===null}function present(value){return null!==value&&"undefined"!=typeof value}function guarded(value){if(typeof value!=="undefined"&&value!==null)return value.length;return-1}function undeclared(){return typeof notDeclaredAnywhere==="undefined"||notDeclaredAnywhere===null}var values=[undefined,null,0,"","set"];console.log(values.map(missing),values.map(present),values.map(guarded),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function missing(value){return typeof value>"u"||value===null}function present(value){return value!==null&&typeof value<"u"}function guarded(value){return typeof value<"u"&&value!==null?value.length:-1}function undeclared(){return typeof notDeclaredAnywhere>"u"||notDeclaredAnywhere===null}var values=[void 0,null,0,"","set"];console.log(values.map(missing),values.map(present),values.map(guarded),undeclared());
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
function missing(e){return typeof e>"u"||e===null}function present(e){return e!==null&&typeof e<"u"}function guarded(e){return typeof e<"u"&&e!==null?e.length:-1}function undeclared(){return typeof notDeclaredAnywhere>"u"||notDeclaredAnywhere===null}var values=[void 0,null,0,"","set"];console.log(values.map(missing),values.map(present),values.map(guarded),undeclared());
```

## prints {"mode":"copy"}: code

```
function missing(value) {
	return typeof value === "undefined" || value === null;
}
function present(value) {
	return null !== value && "undefined" != typeof value;
}
function guarded(value) {
	if (typeof value !== "undefined" && value !== null) return value.length;
	return -1;
}
function undeclared() {
	return typeof notDeclaredAnywhere === "undefined" || notDeclaredAnywhere === null;
}
var values = [undefined, null, 0, "", "set"];
console.log(values.map(missing), values.map(present), values.map(guarded), undeclared());

```
