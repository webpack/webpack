## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] {[10,11] name[12,17] :[17,18] {[19,20] name[21,25] :[25,26] num[27,28] ,[28,29] name[30,34] :[34,35] function[36,44] ([45,46] )[46,47] {[48,49] return[50,56] this[57,61] ==/!=/===/!==[62,65] name[66,69] .[69,70] name[70,75] ;[75,76] }[77,78] }[79,80] }[81,82] ;[82,83] var[84,87] name[88,93] =[94,95] null[96,100] ;[100,101] function[102,110] name[111,114] ([114,115] name[115,121] )[121,122] {[123,124] return[126,132] name[133,139] ?.[139,141] name[141,146] ;[146,147] }[148,149] function[150,158] name[159,164] ([164,165] name[165,171] )[171,172] {[173,174] return[176,182] name[183,189] ?.[189,191] name[191,196] ?.[196,198] name[198,202] ;[202,203] }[204,205] function[206,214] name[215,226] ([226,227] name[227,233] ,[233,234] name[235,239] =[240,241] ([242,243] ([243,244] )[244,245] =>[246,248] name[249,255] ?.[255,257] name[257,262] ?.[262,264] name[264,268] )[268,269] ([269,270] )[270,271] )[271,272] {[273,274] return[276,282] name[283,287] ;[287,288] }[289,290] name[291,298] .[298,299] name[299,302] ([302,303] name[305,310] ([310,311] name[311,314] )[314,315] +/-[316,317] num[318,319] ,[319,320] name[322,327] ([327,328] name[328,333] )[333,334] +/-[335,336] num[337,338] ,[338,339] name[341,344] ([344,345] name[345,348] )[348,349] ?.[349,351] name[351,355] ,[355,356] name[358,361] ([361,362] name[362,367] )[367,368] ?.[368,370] name[370,374] ,[374,375] name[377,380] ([380,381] name[381,384] )[384,385] .[385,386] name[386,390] ([390,391] )[391,392] ,[392,393] name[395,406] ([406,407] name[407,410] )[410,411] ,[411,412] name[414,425] ([425,426] name[426,431] )[431,432] ,[432,433] ([435,436] ([436,437] )[437,438] =>[439,441] name[442,445] ?.[445,447] name[447,452] )[452,453] ([453,454] )[454,455] ?.[455,457] [[457,458] `[458,459] template[459,463] `[463,464] ][464,465] ,[465,466] !/~[468,469] ([469,470] ([470,471] )[471,472] =>[473,475] name[476,481] ?.[481,483] name[483,488] )[488,489] ([489,490] )[490,491] )[492,493] ;[493,494] end=495
```

## parses: tree

```
Program[0,495] sourceType="module"
  body[0]: VariableDeclaration[0,83] kind="var"
    declarations: VariableDeclarator[4,82]
      id: Identifier[4,7] name="box"
      init: ObjectExpression[10,82]
        properties: Property[12,80] kind="init"
          key: Identifier[12,17] name="inner"
          value: ObjectExpression[19,80]
            properties[0]: Property[21,28] kind="init"
              key: Identifier[21,25] name="size"
              value: Literal[27,28] value=2 raw="2"
            properties[1]: Property[30,78] kind="init"
              key: Identifier[30,34] name="read"
              value: FunctionExpression[36,78]
                body: BlockStatement[48,78]
                  body: ReturnStatement[50,76]
                    argument: BinaryExpression[57,75] operator="==="
                      left: ThisExpression[57,61]
                      right: MemberExpression[66,75]
                        object: Identifier[66,69] name="box"
                        property: Identifier[70,75] name="inner"
  body[1]: VariableDeclaration[84,101] kind="var"
    declarations: VariableDeclarator[88,100]
      id: Identifier[88,93] name="empty"
      init: Literal[96,100] raw="null"
  body[2]: FunctionDeclaration[102,149]
    id: Identifier[111,114] name="get"
    params: Identifier[115,121] name="holder"
    body: BlockStatement[123,149]
      body: ReturnStatement[126,147]
        argument: ChainExpression[133,146]
          expression: MemberExpression[133,146] optional
            object: Identifier[133,139] name="holder"
            property: Identifier[141,146] name="inner"
  body[3]: FunctionDeclaration[150,205]
    id: Identifier[159,164] name="sized"
    params: Identifier[165,171] name="holder"
    body: BlockStatement[173,205]
      body: ReturnStatement[176,203]
        argument: ChainExpression[183,202]
          expression: MemberExpression[183,202] optional
            object: MemberExpression[183,196] optional
              object: Identifier[183,189] name="holder"
              property: Identifier[191,196] name="inner"
            property: Identifier[198,202] name="size"
  body[4]: FunctionDeclaration[206,290]
    id: Identifier[215,226] name="withDefault"
    params[0]: Identifier[227,233] name="holder"
    params[1]: AssignmentPattern[235,271]
      left: Identifier[235,239] name="size"
      right: CallExpression[242,271]
        callee: ArrowFunctionExpression[243,268] expression
          body: ChainExpression[249,268]
            expression: MemberExpression[249,268] optional
              object: MemberExpression[249,262] optional
                object: Identifier[249,255] name="holder"
                property: Identifier[257,262] name="inner"
              property: Identifier[264,268] name="size"
    body: BlockStatement[273,290]
      body: ReturnStatement[276,288]
        argument: Identifier[283,287] name="size"
  body[5]: ExpressionStatement[291,494]
    expression: CallExpression[291,493]
      callee: MemberExpression[291,302]
        object: Identifier[291,298] name="console"
        property: Identifier[299,302] name="log"
      arguments[0]: BinaryExpression[305,319] operator="+"
        left: CallExpression[305,315]
          callee: Identifier[305,310] name="sized"
          arguments: Identifier[311,314] name="box"
        right: Literal[318,319] value=1 raw="1"
      arguments[1]: BinaryExpression[322,338] operator="+"
        left: CallExpression[322,334]
          callee: Identifier[322,327] name="sized"
          arguments: Identifier[328,333] name="empty"
        right: Literal[337,338] value=1 raw="1"
      arguments[2]: ChainExpression[341,355]
        expression: MemberExpression[341,355] optional
          object: CallExpression[341,349]
            callee: Identifier[341,344] name="get"
            arguments: Identifier[345,348] name="box"
          property: Identifier[351,355] name="size"
      arguments[3]: ChainExpression[358,374]
        expression: MemberExpression[358,374] optional
          object: CallExpression[358,368]
            callee: Identifier[358,361] name="get"
            arguments: Identifier[362,367] name="empty"
          property: Identifier[370,374] name="size"
      arguments[4]: CallExpression[377,392]
        callee: MemberExpression[377,390]
          object: CallExpression[377,385]
            callee: Identifier[377,380] name="get"
            arguments: Identifier[381,384] name="box"
          property: Identifier[386,390] name="read"
      arguments[5]: CallExpression[395,411]
        callee: Identifier[395,406] name="withDefault"
        arguments: Identifier[407,410] name="box"
      arguments[6]: CallExpression[414,432]
        callee: Identifier[414,425] name="withDefault"
        arguments: Identifier[426,431] name="empty"
      arguments[7]: ChainExpression[435,465]
        expression: MemberExpression[435,465] computed optional
          object: CallExpression[435,455]
            callee: ArrowFunctionExpression[436,452] expression
              body: ChainExpression[442,452]
                expression: MemberExpression[442,452] optional
                  object: Identifier[442,445] name="box"
                  property: Identifier[447,452] name="inner"
          property: TemplateLiteral[458,464]
            quasis: TemplateElement[459,463] value={"raw":"size","cooked":"size"} tail
      arguments[8]: UnaryExpression[468,491] prefix operator="!"
        argument: CallExpression[469,491]
          callee: ArrowFunctionExpression[470,488] expression
            body: ChainExpression[476,488]
              expression: MemberExpression[476,488] optional
                object: Identifier[476,481] name="empty"
                property: Identifier[483,488] name="inner"
```

## prints {"mode":"beautify"}: code

```
var box =
  {
    inner: {
      size: 2,
      read: function() {
        return this === box.inner;
      }
    }
  };
var empty = null;
function get(holder) {
  return holder?.inner;
}
function sized(holder) {
  return holder?.inner?.size;
}
function withDefault(holder, size = (() => holder?.inner?.size)()) {
  return size;
}
console.log(
  sized(box) + 1,
  sized(empty) + 1,
  get(box)?.size,
  get(empty)?.size,
  get(box).read(),
  withDefault(box),
  withDefault(empty),
  (() => box?.inner)()?.[`size`],
  !(() => empty?.inner)()
);
```

## prints {"mode":"minify"}: code

```
var box={inner:{size:2,read:function(){return this===box.inner}}};var empty=null;function get(holder){return holder?.inner}function sized(holder){return holder?.inner?.size}function withDefault(holder,size=(()=>holder?.inner?.size)()){return size}console.log(sized(box)+1,sized(empty)+1,get(box)?.size,get(empty)?.size,get(box).read(),withDefault(box),withDefault(empty),(()=>box?.inner)()?.[`size`],!(()=>empty?.inner)());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
var box={inner:{size:2,read:function(){return this===box.inner}}},empty=null;function get(holder){return holder?.inner}function sized(holder){return holder?.inner?.size}function withDefault(holder,size=holder?.inner?.size){return size}console.log(sized(box)+1,sized(empty)+1,get(box)?.size,get(empty)?.size,get(box).read(),withDefault(box),withDefault(empty),box?.inner?.size,!empty?.inner);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var box={inner:{size:2,read:function(){return this===box.inner}}},empty=null;function get(e){return e?.inner}function sized(e){return e?.inner?.size}function withDefault(e,n=e?.inner?.size){return n}console.log(sized(box)+1,sized(empty)+1,get(box)?.size,get(empty)?.size,get(box).read(),withDefault(box),withDefault(empty),box?.inner?.size,!empty?.inner);
```

## prints {"mode":"copy"}: code

```
var box = { inner: { size: 2, read: function () { return this === box.inner; } } };
var empty = null;
function get(holder) {
	return holder?.inner;
}
function sized(holder) {
	return holder?.inner?.size;
}
function withDefault(holder, size = (() => holder?.inner?.size)()) {
	return size;
}
console.log(
	sized(box) + 1,
	sized(empty) + 1,
	get(box)?.size,
	get(empty)?.size,
	get(box).read(),
	withDefault(box),
	withDefault(empty),
	(() => box?.inner)()?.[`size`],
	!(() => empty?.inner)()
);

```
