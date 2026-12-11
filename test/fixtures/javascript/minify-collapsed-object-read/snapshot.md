## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] )[15,16] {[17,18] const[20,25] name[26,34] =[35,36] {[37,38] name[39,43] :[43,44] num[45,47] }[48,49] ;[49,50] const[52,57] name[58,62] =[63,64] name[65,73] .[73,74] name[74,78] ;[78,79] return[81,87] [[88,89] name[89,93] ,[93,94] name[95,99] ][99,100] ;[100,101] }[102,103] function[104,112] name[113,121] ([121,122] )[122,123] {[124,125] const[127,132] name[133,141] =[142,143] {[144,145] name[146,149] :[149,150] num[151,153] }[154,155] ;[155,156] const[158,163] name[164,169] =[170,171] name[172,180] ?.[180,182] [[182,183] null[183,187] ||[188,190] string[191,196|192,195]="key" ][196,197] ;[197,198] return[200,206] [[207,208] name[208,213] ,[213,214] name[215,220] ][220,221] ;[221,222] }[223,224] function[225,233] name[234,240] ([240,241] )[241,242] {[243,244] const[246,251] name[252,260] =[261,262] {[263,264] name[265,270] :[270,271] {[272,273] name[274,279] :[279,280] num[281,282] }[283,284] }[285,286] ;[286,287] const[289,294] name[295,300] =[301,302] name[303,311] ?.[311,313] name[313,318] ?.[318,320] name[320,325] ;[325,326] return[328,334] [[335,336] name[336,341] ,[341,342] name[343,348] ][348,349] ;[349,350] }[351,352] function[353,361] name[362,369] ([369,370] )[370,371] {[372,373] name[375,378] name[379,387] =[388,389] {[390,391] name[392,395] :[395,396] num[397,398] }[399,400] ;[400,401] name[403,411] =[412,413] null[414,418] ;[418,419] const[421,426] name[427,432] =[433,434] name[435,443] ?.[443,445] name[445,448] ;[448,449] return[451,457] [[458,459] name[459,464] ,[464,465] name[466,471] ][471,472] ;[472,473] }[474,475] name[476,483] .[483,484] name[484,487] ([487,488] name[488,493] ([493,494] )[494,495] ,[495,496] name[497,505] ([505,506] )[506,507] ,[507,508] name[509,515] ([515,516] )[516,517] ,[517,518] name[519,526] ([526,527] )[527,528] )[528,529] ;[529,530] end=531
```

## parses: tree

```
Program[0,531] sourceType="module"
  body[0]: FunctionDeclaration[0,103]
    id: Identifier[9,14] name="plain"
    body: BlockStatement[17,103]
      body[0]: VariableDeclaration[20,50] kind="const"
        declarations: VariableDeclarator[26,49]
          id: Identifier[26,34] name="settings"
          init: ObjectExpression[37,49]
            properties: Property[39,47] kind="init"
              key: Identifier[39,43] name="size"
              value: Literal[45,47] value=42 raw="42"
      body[1]: VariableDeclaration[52,79] kind="const"
        declarations: VariableDeclarator[58,78]
          id: Identifier[58,62] name="size"
          init: MemberExpression[65,78]
            object: Identifier[65,73] name="settings"
            property: Identifier[74,78] name="size"
      body[2]: ReturnStatement[81,101]
        argument: ArrayExpression[88,100]
          elements[0]: Identifier[89,93] name="size"
          elements[1]: Identifier[95,99] name="size"
  body[1]: FunctionDeclaration[104,224]
    id: Identifier[113,121] name="optional"
    body: BlockStatement[124,224]
      body[0]: VariableDeclaration[127,156] kind="const"
        declarations: VariableDeclarator[133,155]
          id: Identifier[133,141] name="settings"
          init: ObjectExpression[144,155]
            properties: Property[146,153] kind="init"
              key: Identifier[146,149] name="key"
              value: Literal[151,153] value=42 raw="42"
      body[1]: VariableDeclaration[158,198] kind="const"
        declarations: VariableDeclarator[164,197]
          id: Identifier[164,169] name="value"
          init: ChainExpression[172,197]
            expression: MemberExpression[172,197] computed optional
              object: Identifier[172,180] name="settings"
              property: LogicalExpression[183,196] operator="||"
                left: Literal[183,187] raw="null"
                right: Literal[191,196] value="key" raw="\"key\""
      body[2]: ReturnStatement[200,222]
        argument: ArrayExpression[207,221]
          elements[0]: Identifier[208,213] name="value"
          elements[1]: Identifier[215,220] name="value"
  body[2]: FunctionDeclaration[225,352]
    id: Identifier[234,240] name="nested"
    body: BlockStatement[243,352]
      body[0]: VariableDeclaration[246,287] kind="const"
        declarations: VariableDeclarator[252,286]
          id: Identifier[252,260] name="settings"
          init: ObjectExpression[263,286]
            properties: Property[265,284] kind="init"
              key: Identifier[265,270] name="inner"
              value: ObjectExpression[272,284]
                properties: Property[274,282] kind="init"
                  key: Identifier[274,279] name="depth"
                  value: Literal[281,282] value=2 raw="2"
      body[1]: VariableDeclaration[289,326] kind="const"
        declarations: VariableDeclarator[295,325]
          id: Identifier[295,300] name="depth"
          init: ChainExpression[303,325]
            expression: MemberExpression[303,325] optional
              object: MemberExpression[303,318] optional
                object: Identifier[303,311] name="settings"
                property: Identifier[313,318] name="inner"
              property: Identifier[320,325] name="depth"
      body[2]: ReturnStatement[328,350]
        argument: ArrayExpression[335,349]
          elements[0]: Identifier[336,341] name="depth"
          elements[1]: Identifier[343,348] name="depth"
  body[3]: FunctionDeclaration[353,475]
    id: Identifier[362,369] name="nullish"
    body: BlockStatement[372,475]
      body[0]: VariableDeclaration[375,401] kind="let"
        declarations: VariableDeclarator[379,400]
          id: Identifier[379,387] name="settings"
          init: ObjectExpression[390,400]
            properties: Property[392,398] kind="init"
              key: Identifier[392,395] name="key"
              value: Literal[397,398] value=1 raw="1"
      body[1]: ExpressionStatement[403,419]
        expression: AssignmentExpression[403,418] operator="="
          left: Identifier[403,411] name="settings"
          right: Literal[414,418] raw="null"
      body[2]: VariableDeclaration[421,449] kind="const"
        declarations: VariableDeclarator[427,448]
          id: Identifier[427,432] name="value"
          init: ChainExpression[435,448]
            expression: MemberExpression[435,448] optional
              object: Identifier[435,443] name="settings"
              property: Identifier[445,448] name="key"
      body[3]: ReturnStatement[451,473]
        argument: ArrayExpression[458,472]
          elements[0]: Identifier[459,464] name="value"
          elements[1]: Identifier[466,471] name="value"
  body[4]: ExpressionStatement[476,530]
    expression: CallExpression[476,529]
      callee: MemberExpression[476,487]
        object: Identifier[476,483] name="console"
        property: Identifier[484,487] name="log"
      arguments[0]: CallExpression[488,495]
        callee: Identifier[488,493] name="plain"
      arguments[1]: CallExpression[497,507]
        callee: Identifier[497,505] name="optional"
      arguments[2]: CallExpression[509,517]
        callee: Identifier[509,515] name="nested"
      arguments[3]: CallExpression[519,528]
        callee: Identifier[519,526] name="nullish"
```

## prints {"mode":"beautify"}: code

```
function plain() {
  const settings = { size: 42 };
  const size = settings.size;
  return [size, size];
}
function optional() {
  const settings = { key: 42 };
  const value = settings?.[null || "key"];
  return [value, value];
}
function nested() {
  const settings = { inner: { depth: 2 } };
  const depth = settings?.inner?.depth;
  return [depth, depth];
}
function nullish() {
  let settings = { key: 1 };
  settings = null;
  const value = settings?.key;
  return [value, value];
}
console.log(plain(), optional(), nested(), nullish());
```

## prints {"mode":"minify"}: code

```
function plain(){const settings={size:42};const size=settings.size;return[size,size]}function optional(){const settings={key:42};const value=settings?.[null||"key"];return[value,value]}function nested(){const settings={inner:{depth:2}};const depth=settings?.inner?.depth;return[depth,depth]}function nullish(){let settings={key:1};settings=null;const value=settings?.key;return[value,value]}console.log(plain(),optional(),nested(),nullish());
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function plain(){return[42,42]}function optional(){return[42,42]}function nested(){return[2,2]}function nullish(){let value=void 0;return[value,value]}console.log(plain(),optional(),nested(),nullish());
```

## prints {"mode":"minify","ecma":2020,"compress":{},"mangle":false}: code

```
function plain(){return[42,42]}function optional(){return[42,42]}function nested(){return[2,2]}function nullish(){let value=void 0;return[value,value]}console.log(plain(),optional(),nested(),nullish());
```

## prints {"mode":"copy"}: code

```
function plain() {
	const settings = { size: 42 };
	const size = settings.size;
	return [size, size];
}
function optional() {
	const settings = { key: 42 };
	const value = settings?.[null || "key"];
	return [value, value];
}
function nested() {
	const settings = { inner: { depth: 2 } };
	const depth = settings?.inner?.depth;
	return [depth, depth];
}
function nullish() {
	let settings = { key: 1 };
	settings = null;
	const value = settings?.key;
	return [value, value];
}
console.log(plain(), optional(), nested(), nullish());

```
