## tokenizes: tokens

```
function[0,8] name[9,15] ([15,16] name[16,20] ,[20,21] name[22,24] ,[24,25] name[26,31] ,[31,32] name[33,37] ,[37,38] name[39,44] ,[44,45] name[46,50] )[50,51] {[52,53] return[55,61] {[62,63] name[64,68] ,[68,69] name[70,72] ,[72,73] name[74,79] ,[79,80] name[81,85] ,[85,86] name[87,92] ,[92,93] name[94,98] }[99,100] ;[100,101] }[102,103] function[104,112] name[113,118] ([118,119] name[119,122] ,[122,123] name[124,129] )[129,130] {[131,132] return[134,140] name[141,147] ([147,148] num[148,149] ,[149,150] name[151,154] ,[154,155] name[156,165] ,[165,166] name[167,172] )[172,173] ;[173,174] }[175,176] name[177,184] .[184,185] name[185,188] ([188,189] name[189,193] .[193,194] name[194,203] ([203,204] name[204,210] .[210,211] name[211,218] ([218,219] name[219,224] ([224,225] num[225,226] ,[226,227] string[228,235|229,234]="first" )[235,236] )[236,237] )[237,238] ,[238,239] name[240,245] ([245,246] num[246,247] ,[247,248] string[249,257|250,256]="second" )[257,258] .[258,259] name[259,263] )[263,264] ;[264,265] end=266
```

## parses: tree

```
Program[0,266] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,15] name="record"
    params[0]: Identifier[16,20] name="kind"
    params[1]: Identifier[22,24] name="id"
    params[2]: Identifier[26,31] name="label"
    params[3]: Identifier[33,37] name="data"
    params[4]: Identifier[39,44] name="extra"
    params[5]: Identifier[46,50] name="meta"
    body: BlockStatement[52,103]
      body: ReturnStatement[55,101]
        argument: ObjectExpression[62,100]
          properties[0]: Property[64,68] shorthand kind="init"
            key: Identifier[64,68] name="kind"
            value: Identifier[64,68] name="kind"
          properties[1]: Property[70,72] shorthand kind="init"
            key: Identifier[70,72] name="id"
            value: Identifier[70,72] name="id"
          properties[2]: Property[74,79] shorthand kind="init"
            key: Identifier[74,79] name="label"
            value: Identifier[74,79] name="label"
          properties[3]: Property[81,85] shorthand kind="init"
            key: Identifier[81,85] name="data"
            value: Identifier[81,85] name="data"
          properties[4]: Property[87,92] shorthand kind="init"
            key: Identifier[87,92] name="extra"
            value: Identifier[87,92] name="extra"
          properties[5]: Property[94,98] shorthand kind="init"
            key: Identifier[94,98] name="meta"
            value: Identifier[94,98] name="meta"
  body[1]: FunctionDeclaration[104,176]
    id: Identifier[113,118] name="build"
    params[0]: Identifier[119,122] name="key"
    params[1]: Identifier[124,129] name="value"
    body: BlockStatement[131,176]
      body: ReturnStatement[134,174]
        argument: CallExpression[141,173]
          callee: Identifier[141,147] name="record"
          arguments[0]: Literal[148,149] value=9 raw="9"
          arguments[1]: Identifier[151,154] name="key"
          arguments[2]: Identifier[156,165] name="undefined"
          arguments[3]: Identifier[167,172] name="value"
  body[2]: ExpressionStatement[177,265]
    expression: CallExpression[177,264]
      callee: MemberExpression[177,188]
        object: Identifier[177,184] name="console"
        property: Identifier[185,188] name="log"
      arguments[0]: CallExpression[189,238]
        callee: MemberExpression[189,203]
          object: Identifier[189,193] name="JSON"
          property: Identifier[194,203] name="stringify"
        arguments: CallExpression[204,237]
          callee: MemberExpression[204,218]
            object: Identifier[204,210] name="Object"
            property: Identifier[211,218] name="entries"
          arguments: CallExpression[219,236]
            callee: Identifier[219,224] name="build"
            arguments[0]: Literal[225,226] value=1 raw="1"
            arguments[1]: Literal[228,235] value="first" raw="\"first\""
      arguments[1]: MemberExpression[240,263]
        object: CallExpression[240,258]
          callee: Identifier[240,245] name="build"
          arguments[0]: Literal[246,247] value=2 raw="2"
          arguments[1]: Literal[249,257] value="second" raw="\"second\""
        property: Identifier[259,263] name="data"
```

## prints {"mode":"beautify"}: code

```
function record(kind, id, label, data, extra, meta) {
  return {
    kind: kind,
    id: id,
    label: label,
    data: data,
    extra: extra,
    meta: meta,
  };
}
function build(key, value) {
  return record(9, key, undefined, value);
}
console.log(
  JSON.stringify(Object.entries(build(1, "first"))),
  build(2, "second").data
);
```

## prints {"mode":"minify"}: code

```
function record(kind,id,label,data,extra,meta){return{kind:kind,id:id,label:label,data:data,extra:extra,meta:meta}}function build(key,value){return record(9,key,undefined,value)}console.log(JSON.stringify(Object.entries(build(1,"first"))),build(2,"second").data);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
function build(key,value){return{kind:9,id:key,label:void 0,data:value,extra:void 0,meta:void 0}}console.log(JSON.stringify(Object.entries(build(1,"first"))),build(2,"second").data);
```

## prints {"mode":"minify","ecma":2020,"compress":{"toplevel":true},"mangle":true}: code

```
function build(e,d){return{kind:9,id:e,label:void 0,data:d,extra:void 0,meta:void 0}}console.log(JSON.stringify(Object.entries(build(1,`first`))),build(2,`second`).data);
```

## prints {"mode":"copy"}: code

```
function record(kind, id, label, data, extra, meta) {
	return { kind, id, label, data, extra, meta };
}
function build(key, value) {
	return record(9, key, undefined, value);
}
console.log(JSON.stringify(Object.entries(build(1, "first"))), build(2, "second").data);

```
