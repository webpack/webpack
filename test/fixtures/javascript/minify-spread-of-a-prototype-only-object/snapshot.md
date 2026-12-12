## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] {[12,13] name[14,23] :[23,24] true[25,29] }[30,31] ;[31,32] var[33,36] name[37,43] =[44,45] {[46,47] ...[48,51] {[51,52] name[53,62] :[62,63] name[64,69] }[70,71] }[72,73] ;[73,74] var[75,78] name[79,84] =[85,86] {[87,88] ...[89,92] {[92,93] name[94,103] :[103,104] name[105,110] ,[110,111] name[112,115] :[115,116] num[117,118] }[119,120] }[121,122] ;[122,123] var[124,127] name[128,134] =[135,136] {[137,138] ...[139,142] {[142,143] string[144,155|145,154]="__proto__" :[155,156] null[157,161] }[162,163] }[164,165] ;[165,166] name[167,174] .[174,175] name[175,178] ([178,179] name[181,187] .[187,188] name[188,197] ,[197,198] name[200,206] .[206,207] name[207,221] ([221,222] name[222,228] )[228,229] ==/!=/===/!==[230,233] name[234,240] .[240,241] name[241,250] ,[250,251] name[253,258] .[258,259] name[259,268] ,[268,269] name[271,276] .[276,277] name[277,280] ,[280,281] name[283,289] .[289,290] name[290,294] ([294,295] name[295,301] )[301,302] .[302,303] name[303,309] )[310,311] ;[311,312] end=313
```

## parses: tree

```
Program[0,313] sourceType="module"
  body[0]: VariableDeclaration[0,32] kind="var"
    declarations: VariableDeclarator[4,31]
      id: Identifier[4,9] name="proto"
      init: ObjectExpression[12,31]
        properties: Property[14,29] kind="init"
          key: Identifier[14,23] name="inherited"
          value: Literal[25,29] value=true raw="true"
  body[1]: VariableDeclaration[33,74] kind="var"
    declarations: VariableDeclarator[37,73]
      id: Identifier[37,43] name="copied"
      init: ObjectExpression[46,73]
        properties: SpreadElement[48,71]
          argument: ObjectExpression[51,71]
            properties: Property[53,69] kind="init"
              key: Identifier[53,62] name="__proto__"
              value: Identifier[64,69] name="proto"
  body[2]: VariableDeclaration[75,123] kind="var"
    declarations: VariableDeclarator[79,122]
      id: Identifier[79,84] name="mixed"
      init: ObjectExpression[87,122]
        properties: SpreadElement[89,120]
          argument: ObjectExpression[92,120]
            properties[0]: Property[94,110] kind="init"
              key: Identifier[94,103] name="__proto__"
              value: Identifier[105,110] name="proto"
            properties[1]: Property[112,118] kind="init"
              key: Identifier[112,115] name="own"
              value: Literal[117,118] value=1 raw="1"
  body[3]: VariableDeclaration[124,166] kind="var"
    declarations: VariableDeclarator[128,165]
      id: Identifier[128,134] name="quoted"
      init: ObjectExpression[137,165]
        properties: SpreadElement[139,163]
          argument: ObjectExpression[142,163]
            properties: Property[144,161] kind="init"
              key: Literal[144,155] value="__proto__" raw="\"__proto__\""
              value: Literal[157,161] raw="null"
  body[4]: ExpressionStatement[167,312]
    expression: CallExpression[167,311]
      callee: MemberExpression[167,178]
        object: Identifier[167,174] name="console"
        property: Identifier[175,178] name="log"
      arguments[0]: MemberExpression[181,197]
        object: Identifier[181,187] name="copied"
        property: Identifier[188,197] name="inherited"
      arguments[1]: BinaryExpression[200,250] operator="==="
        left: CallExpression[200,229]
          callee: MemberExpression[200,221]
            object: Identifier[200,206] name="Object"
            property: Identifier[207,221] name="getPrototypeOf"
          arguments: Identifier[222,228] name="copied"
        right: MemberExpression[234,250]
          object: Identifier[234,240] name="Object"
          property: Identifier[241,250] name="prototype"
      arguments[2]: MemberExpression[253,268]
        object: Identifier[253,258] name="mixed"
        property: Identifier[259,268] name="inherited"
      arguments[3]: MemberExpression[271,280]
        object: Identifier[271,276] name="mixed"
        property: Identifier[277,280] name="own"
      arguments[4]: MemberExpression[283,309]
        object: CallExpression[283,302]
          callee: MemberExpression[283,294]
            object: Identifier[283,289] name="Object"
            property: Identifier[290,294] name="keys"
          arguments: Identifier[295,301] name="quoted"
        property: Identifier[303,309] name="length"
```

## prints {"mode":"beautify"}: code

```
var proto = { inherited: true };
var copied = { ...{ __proto__: proto } };
var mixed = { ...{ __proto__: proto, own: 1 } };
var quoted = { ...{ __proto__: null } };
console.log(
  copied.inherited,
  Object.getPrototypeOf(copied) === Object.prototype,
  mixed.inherited,
  mixed.own,
  Object.keys(quoted).length
);
```

## prints {"mode":"minify"}: code

```
var proto={inherited:true};var copied={...{__proto__:proto}};var mixed={...{__proto__:proto,own:1}};var quoted={...{__proto__:null}};console.log(copied.inherited,Object.getPrototypeOf(copied)===Object.prototype,mixed.inherited,mixed.own,Object.keys(quoted).length);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var proto={inherited:!0},copied={},mixed={...{__proto__:proto,own:1}},quoted={};console.log(copied.inherited,Object.getPrototypeOf(copied)===Object.prototype,mixed.inherited,mixed.own,Object.keys(quoted).length);
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
var proto={inherited:!0},copied={},mixed={...{__proto__:proto,own:1}},quoted={};console.log(copied.inherited,Object.getPrototypeOf(copied)===Object.prototype,mixed.inherited,mixed.own,Object.keys(quoted).length);
```

## prints {"mode":"copy"}: code

```
var proto = { inherited: true };
var copied = { ...{ __proto__: proto } };
var mixed = { ...{ __proto__: proto, own: 1 } };
var quoted = { ...{ "__proto__": null } };
console.log(
	copied.inherited,
	Object.getPrototypeOf(copied) === Object.prototype,
	mixed.inherited,
	mixed.own,
	Object.keys(quoted).length
);

```
