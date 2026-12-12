## tokenizes: tokens

```
function[0,8] name[9,17] ([17,18] name[18,23] ,[23,24] name[25,34] )[34,35] {[36,37] return[39,45] name[46,51] ==/!=/===/!==[52,54] null[55,59] ?[60,61] name[62,67] :[68,69] name[70,79] ;[79,80] }[81,82] function[83,91] name[92,98] ([98,99] name[99,104] ,[104,105] name[106,115] )[115,116] {[117,118] if[120,122] ([123,124] name[124,129] ==/!=/===/!==[130,132] null[133,137] )[137,138] name[139,144] =[145,146] name[147,156] ;[156,157] return[159,165] name[166,171] ;[171,172] }[173,174] [[175,176] null[176,180] ,[180,181] num[182,183] ,[183,184] string[185,187|186,186]="" ][187,188] .[188,189] name[189,196] ([196,197] function[197,205] ([206,207] name[207,212] )[212,213] {[214,215] name[217,224] .[224,225] name[225,228] ([228,229] name[229,237] ([237,238] name[238,243] ,[243,244] num[245,246] )[246,247] ,[247,248] name[249,255] ([255,256] name[256,261] ,[261,262] num[263,264] )[264,265] )[265,266] ;[266,267] }[268,269] )[269,270] ;[270,271] end=272
```

## parses: tree

```
Program[0,272] sourceType="module"
  body[0]: FunctionDeclaration[0,82]
    id: Identifier[9,17] name="fallback"
    params[0]: Identifier[18,23] name="value"
    params[1]: Identifier[25,34] name="otherwise"
    body: BlockStatement[36,82]
      body: ReturnStatement[39,80]
        argument: ConditionalExpression[46,79]
          test: BinaryExpression[46,59] operator="!="
            left: Identifier[46,51] name="value"
            right: Literal[55,59] raw="null"
          consequent: Identifier[62,67] name="value"
          alternate: Identifier[70,79] name="otherwise"
  body[1]: FunctionDeclaration[83,174]
    id: Identifier[92,98] name="assign"
    params[0]: Identifier[99,104] name="value"
    params[1]: Identifier[106,115] name="otherwise"
    body: BlockStatement[117,174]
      body[0]: IfStatement[120,157]
        test: BinaryExpression[124,137] operator="=="
          left: Identifier[124,129] name="value"
          right: Literal[133,137] raw="null"
        consequent: ExpressionStatement[139,157]
          expression: AssignmentExpression[139,156] operator="="
            left: Identifier[139,144] name="value"
            right: Identifier[147,156] name="otherwise"
      body[1]: ReturnStatement[159,172]
        argument: Identifier[166,171] name="value"
  body[2]: ExpressionStatement[175,271]
    expression: CallExpression[175,270]
      callee: MemberExpression[175,196]
        object: ArrayExpression[175,188]
          elements[0]: Literal[176,180] raw="null"
          elements[1]: Literal[182,183] value=0 raw="0"
          elements[2]: Literal[185,187] raw="\"\""
        property: Identifier[189,196] name="forEach"
      arguments: FunctionExpression[197,269]
        params: Identifier[207,212] name="value"
        body: BlockStatement[214,269]
          body: ExpressionStatement[217,267]
            expression: CallExpression[217,266]
              callee: MemberExpression[217,228]
                object: Identifier[217,224] name="console"
                property: Identifier[225,228] name="log"
              arguments[0]: CallExpression[229,247]
                callee: Identifier[229,237] name="fallback"
                arguments[0]: Identifier[238,243] name="value"
                arguments[1]: Literal[245,246] value=1 raw="1"
              arguments[1]: CallExpression[249,265]
                callee: Identifier[249,255] name="assign"
                arguments[0]: Identifier[256,261] name="value"
                arguments[1]: Literal[263,264] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
function fallback(value, otherwise) {
  return value != null ? value : otherwise;
}
function assign(value, otherwise) {
  if (value == null) value = otherwise;
  return value;
}
[null, 0, ""].forEach(
  function(value) {
    console.log(fallback(value, 1), assign(value, 2));
  }
);
```

## prints {"mode":"minify"}: code

```
function fallback(value,otherwise){return value!=null?value:otherwise}function assign(value,otherwise){if(value==null)value=otherwise;return value}[null,0,""].forEach(function(value){console.log(fallback(value,1),assign(value,2))});
```

## prints {"mode":"minify","compress":{},"ecma":2019,"mangle":false}: code

```
function fallback(value,otherwise){return value!=null?value:otherwise}function assign(value,otherwise){if(value==null)value=otherwise;return value}[null,0,``].forEach(function(value){console.log(fallback(value,1),assign(value,2))});
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function fallback(value,otherwise){return value??otherwise}function assign(value,otherwise){return value??(value=otherwise),value}[null,0,``].forEach(function(value){console.log(fallback(value,1),assign(value,2))});
```

## prints {"mode":"copy"}: code

```
function fallback(value, otherwise) {
	return value != null ? value : otherwise;
}
function assign(value, otherwise) {
	if (value == null) value = otherwise;
	return value;
}
[null, 0, ""].forEach(function (value) {
	console.log(fallback(value, 1), assign(value, 2));
});

```
