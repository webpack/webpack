## tokenizes: tokens

```
var[0,3] name[4,7] =[8,9] num[10,11] ;[11,12] const[13,18] name[19,24] =[25,26] name[27,32] =>[33,35] ([36,37] {[37,38] name[39,42] :[42,43] name[44,49] }[50,51] )[51,52] ;[52,53] const[54,59] name[60,68] =[69,70] name[71,74] =>[75,77] ([78,79] {[79,80] name[81,84] }[85,86] )[86,87] ;[87,88] const[89,94] name[95,103] =[104,105] name[106,111] =>[112,114] ([115,116] {[116,117] name[118,121] :[121,122] name[123,128] }[129,130] )[130,131] ;[131,132] const[133,138] name[139,148] =[149,150] name[151,156] =>[157,159] ([160,161] {[161,162] name[163,166] :[166,167] name[168,173] ,[173,174] name[175,180] :[180,181] name[182,185] }[186,187] )[187,188] ;[188,189] const[190,195] name[196,202] =[203,204] name[205,210] =>[211,213] ([214,215] {[215,216] name[217,220] :[220,221] name[222,227] ,[227,228] name[229,233] :[233,234] ([235,236] )[236,237] =>[238,240] name[241,244] }[245,246] )[246,247] ;[247,248] const[249,254] name[255,263] =[264,265] ([266,267] name[267,272] ,[272,273] name[274,279] )[279,280] =>[281,283] ([284,285] {[285,286] name[287,290] :[290,291] name[292,297] ,[297,298] name[299,304] }[305,306] )[306,307] ;[307,308] const[309,314] name[315,321] =[322,323] name[324,329] =>[330,332] {[333,334] var[335,338] name[339,344] =[345,346] name[347,350] ;[350,351] return[352,358] {[359,360] name[361,364] :[364,365] name[366,371] ,[371,372] name[373,378] }[379,380] ;[380,381] }[382,383] ;[383,384] const[385,390] name[391,398] =[399,400] name[401,406] =>[407,409] {[410,411] name[412,417] ++/--[417,419] ;[419,420] return[421,427] {[428,429] name[430,433] :[433,434] name[435,440] }[441,442] ;[442,443] }[444,445] ;[445,446] const[447,452] name[453,459] =[460,461] name[462,467] =>[468,470] {[471,472] name[473,477] ([477,478] string[478,485|479,484]="input" )[485,486] ;[486,487] return[488,494] {[495,496] name[497,500] :[500,501] name[502,507] }[508,509] ;[509,510] }[511,512] ;[512,513] const[514,519] name[520,528] =[529,530] name[531,536] =>[537,539] ([540,541] {[541,542] for[543,546] :[546,547] name[548,553] }[554,555] )[555,556] ;[556,557] name[558,565] .[565,566] name[566,569] ([569,570] name[570,575] ([575,576] num[576,577] )[577,578] .[578,579] name[579,582] ,[582,583] name[584,593] ([593,594] num[594,595] )[595,596] .[596,597] name[597,602] ,[602,603] name[604,610] ([610,611] num[611,612] )[612,613] .[613,614] name[614,618] ([618,619] )[619,620] ,[620,621] name[622,630] ([630,631] num[631,632] ,[632,633] num[634,635] )[635,636] .[636,637] name[637,642] )[642,643] ;[643,644] name[645,652] .[652,653] name[653,656] ([656,657] name[657,663] ([663,664] num[664,665] )[665,666] .[666,667] name[667,670] ,[670,671] name[672,679] ([679,680] num[680,681] )[681,682] .[682,683] name[683,686] ,[686,687] name[688,694] ([694,695] num[695,696] )[696,697] .[697,698] name[698,701] ,[701,702] name[703,711] ([711,712] num[712,714] )[714,715] .[715,716] for[716,719] )[719,720] ;[720,721] name[722,729] .[729,730] name[730,733] ([733,734] name[734,742] ([742,743] num[743,745] )[745,746] .[746,747] name[747,750] ,[750,751] name[752,760] ([760,761] num[761,763] )[763,764] .[764,765] name[765,768] )[768,769] ;[769,770] end=771
```

## parses: tree

```
Program[0,771] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="var"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,7] name="val"
      init: Literal[10,11] value=9 raw="9"
  body[1]: VariableDeclaration[13,53] kind="const"
    declarations: VariableDeclarator[19,52]
      id: Identifier[19,24] name="plain"
      init: ArrowFunctionExpression[27,52] expression
        params: Identifier[27,32] name="input"
        body: ObjectExpression[37,51]
          properties: Property[39,49] kind="init"
            key: Identifier[39,42] name="val"
            value: Identifier[44,49] name="input"
  body[2]: VariableDeclaration[54,88] kind="const"
    declarations: VariableDeclarator[60,87]
      id: Identifier[60,68] name="authored"
      init: ArrowFunctionExpression[71,87] expression
        params: Identifier[71,74] name="tag"
        body: ObjectExpression[79,86]
          properties: Property[81,84] shorthand kind="init"
            key: Identifier[81,84] name="tag"
            value: Identifier[81,84] name="tag"
  body[3]: VariableDeclaration[89,132] kind="const"
    declarations: VariableDeclarator[95,131]
      id: Identifier[95,103] name="expanded"
      init: ArrowFunctionExpression[106,131] expression
        params: Identifier[106,111] name="input"
        body: ObjectExpression[116,130]
          properties: Property[118,128] kind="init"
            key: Identifier[118,121] name="doc"
            value: Identifier[123,128] name="input"
  body[4]: VariableDeclaration[133,189] kind="const"
    declarations: VariableDeclarator[139,188]
      id: Identifier[139,148] name="collision"
      init: ArrowFunctionExpression[151,188] expression
        params: Identifier[151,156] name="input"
        body: ObjectExpression[161,187]
          properties[0]: Property[163,173] kind="init"
            key: Identifier[163,166] name="val"
            value: Identifier[168,173] name="input"
          properties[1]: Property[175,185] kind="init"
            key: Identifier[175,180] name="other"
            value: Identifier[182,185] name="val"
  body[5]: VariableDeclaration[190,248] kind="const"
    declarations: VariableDeclarator[196,247]
      id: Identifier[196,202] name="nested"
      init: ArrowFunctionExpression[205,247] expression
        params: Identifier[205,210] name="input"
        body: ObjectExpression[215,246]
          properties[0]: Property[217,227] kind="init"
            key: Identifier[217,220] name="val"
            value: Identifier[222,227] name="input"
          properties[1]: Property[229,244] kind="init"
            key: Identifier[229,233] name="read"
            value: ArrowFunctionExpression[235,244] expression
              body: Identifier[241,244] name="val"
  body[6]: VariableDeclaration[249,308] kind="const"
    declarations: VariableDeclarator[255,307]
      id: Identifier[255,263] name="multiple"
      init: ArrowFunctionExpression[266,307] expression
        params[0]: Identifier[267,272] name="input"
        params[1]: Identifier[274,279] name="other"
        body: ObjectExpression[285,306]
          properties[0]: Property[287,297] kind="init"
            key: Identifier[287,290] name="val"
            value: Identifier[292,297] name="input"
          properties[1]: Property[299,304] shorthand kind="init"
            key: Identifier[299,304] name="other"
            value: Identifier[299,304] name="other"
  body[7]: VariableDeclaration[309,384] kind="const"
    declarations: VariableDeclarator[315,383]
      id: Identifier[315,321] name="locals"
      init: ArrowFunctionExpression[324,383]
        params: Identifier[324,329] name="input"
        body: BlockStatement[333,383]
          body[0]: VariableDeclaration[335,351] kind="var"
            declarations: VariableDeclarator[339,350]
              id: Identifier[339,344] name="other"
              init: Identifier[347,350] name="val"
          body[1]: ReturnStatement[352,381]
            argument: ObjectExpression[359,380]
              properties[0]: Property[361,371] kind="init"
                key: Identifier[361,364] name="val"
                value: Identifier[366,371] name="input"
              properties[1]: Property[373,378] shorthand kind="init"
                key: Identifier[373,378] name="other"
                value: Identifier[373,378] name="other"
  body[8]: VariableDeclaration[385,446] kind="const"
    declarations: VariableDeclarator[391,445]
      id: Identifier[391,398] name="written"
      init: ArrowFunctionExpression[401,445]
        params: Identifier[401,406] name="input"
        body: BlockStatement[410,445]
          body[0]: ExpressionStatement[412,420]
            expression: UpdateExpression[412,419] operator="++"
              argument: Identifier[412,417] name="input"
          body[1]: ReturnStatement[421,443]
            argument: ObjectExpression[428,442]
              properties: Property[430,440] kind="init"
                key: Identifier[430,433] name="val"
                value: Identifier[435,440] name="input"
  body[9]: VariableDeclaration[447,513] kind="const"
    declarations: VariableDeclarator[453,512]
      id: Identifier[453,459] name="pinned"
      init: ArrowFunctionExpression[462,512]
        params: Identifier[462,467] name="input"
        body: BlockStatement[471,512]
          body[0]: ExpressionStatement[473,487]
            expression: CallExpression[473,486]
              callee: Identifier[473,477] name="eval"
              arguments: Literal[478,485] value="input" raw="\"input\""
          body[1]: ReturnStatement[488,510]
            argument: ObjectExpression[495,509]
              properties: Property[497,507] kind="init"
                key: Identifier[497,500] name="val"
                value: Identifier[502,507] name="input"
  body[10]: VariableDeclaration[514,557] kind="const"
    declarations: VariableDeclarator[520,556]
      id: Identifier[520,528] name="reserved"
      init: ArrowFunctionExpression[531,556] expression
        params: Identifier[531,536] name="input"
        body: ObjectExpression[541,555]
          properties: Property[543,553] kind="init"
            key: Identifier[543,546] name="for"
            value: Identifier[548,553] name="input"
  body[11]: ExpressionStatement[558,644]
    expression: CallExpression[558,643]
      callee: MemberExpression[558,569]
        object: Identifier[558,565] name="console"
        property: Identifier[566,569] name="log"
      arguments[0]: MemberExpression[570,582]
        object: CallExpression[570,578]
          callee: Identifier[570,575] name="plain"
          arguments: Literal[576,577] value=1 raw="1"
        property: Identifier[579,582] name="val"
      arguments[1]: MemberExpression[584,602]
        object: CallExpression[584,596]
          callee: Identifier[584,593] name="collision"
          arguments: Literal[594,595] value=2 raw="2"
        property: Identifier[597,602] name="other"
      arguments[2]: CallExpression[604,620]
        callee: MemberExpression[604,618]
          object: CallExpression[604,613]
            callee: Identifier[604,610] name="nested"
            arguments: Literal[611,612] value=3 raw="3"
          property: Identifier[614,618] name="read"
      arguments[3]: MemberExpression[622,642]
        object: CallExpression[622,636]
          callee: Identifier[622,630] name="multiple"
          arguments[0]: Literal[631,632] value=4 raw="4"
          arguments[1]: Literal[634,635] value=5 raw="5"
        property: Identifier[637,642] name="other"
  body[12]: ExpressionStatement[645,721]
    expression: CallExpression[645,720]
      callee: MemberExpression[645,656]
        object: Identifier[645,652] name="console"
        property: Identifier[653,656] name="log"
      arguments[0]: MemberExpression[657,670]
        object: CallExpression[657,666]
          callee: Identifier[657,663] name="locals"
          arguments: Literal[664,665] value=6 raw="6"
        property: Identifier[667,670] name="val"
      arguments[1]: MemberExpression[672,686]
        object: CallExpression[672,682]
          callee: Identifier[672,679] name="written"
          arguments: Literal[680,681] value=7 raw="7"
        property: Identifier[683,686] name="val"
      arguments[2]: MemberExpression[688,701]
        object: CallExpression[688,697]
          callee: Identifier[688,694] name="pinned"
          arguments: Literal[695,696] value=8 raw="8"
        property: Identifier[698,701] name="val"
      arguments[3]: MemberExpression[703,719]
        object: CallExpression[703,715]
          callee: Identifier[703,711] name="reserved"
          arguments: Literal[712,714] value=10 raw="10"
        property: Identifier[716,719] name="for"
  body[13]: ExpressionStatement[722,770]
    expression: CallExpression[722,769]
      callee: MemberExpression[722,733]
        object: Identifier[722,729] name="console"
        property: Identifier[730,733] name="log"
      arguments[0]: MemberExpression[734,750]
        object: CallExpression[734,746]
          callee: Identifier[734,742] name="authored"
          arguments: Literal[743,745] value=11 raw="11"
        property: Identifier[747,750] name="tag"
      arguments[1]: MemberExpression[752,768]
        object: CallExpression[752,764]
          callee: Identifier[752,760] name="expanded"
          arguments: Literal[761,763] value=12 raw="12"
        property: Identifier[765,768] name="doc"
```

## prints {"mode":"beautify"}: code

```
var val = 9;
const plain = (input) => ({ val: input });
const authored = (tag) => ({ tag: tag });
const expanded = (input) => ({ doc: input });
const collision = (input) => ({ val: input, other: val });
const nested = (input) => ({ val: input, read: () => val });
const multiple = (input, other) => ({ val: input, other: other });
const locals = (input) => {
  var other = val;
  return { val: input, other: other };
};
const written = (input) => {
  input++;
  return { val: input };
};
const pinned = (input) => {
  eval("input");
  return { val: input };
};
const reserved = (input) => ({ for: input });
console.log(
  plain(1).val,
  collision(2).other,
  nested(3).read(),
  multiple(4, 5).other
);
console.log(locals(6).val, written(7).val, pinned(8).val, reserved(10).for);
console.log(authored(11).tag, expanded(12).doc);
```

## prints {"mode":"minify"}: code

```
var val=9;const plain=input=>({val:input});const authored=tag=>({tag:tag});const expanded=input=>({doc:input});const collision=input=>({val:input,other:val});const nested=input=>({val:input,read:()=>val});const multiple=(input,other)=>({val:input,other:other});const locals=input=>{var other=val;return{val:input,other:other}};const written=input=>{input++;return{val:input}};const pinned=input=>{eval("input");return{val:input}};const reserved=input=>({for:input});console.log(plain(1).val,collision(2).other,nested(3).read(),multiple(4,5).other);console.log(locals(6).val,written(7).val,pinned(8).val,reserved(10).for);console.log(authored(11).tag,expanded(12).doc);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":false,"module":false,"ecma":2020}: code

```
var val=9;const plain=input=>({val:input}),authored=tag=>({tag}),expanded=input=>({doc:input}),collision=input=>({val:input,other:val}),nested=input=>({val:input,read:()=>val}),multiple=(input,other)=>({val:input,other}),locals=input=>({val:input,other:val}),written=input=>(input++,{val:input}),pinned=input=>(eval(`input`),{val:input}),reserved=input=>({for:input});console.log(plain(1).val,collision(2).other,nested(3).read(),multiple(4,5).other),console.log(locals(6).val,written(7).val,pinned(8).val,reserved(10).for),console.log(authored(11).tag,expanded(12).doc);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"module":false,"ecma":2020}: code

```
var val=9;const plain=t=>({val:t}),authored=tag=>({tag}),expanded=t=>({doc:t}),collision=t=>({val:t,other:val}),nested=t=>({val:t,read:()=>val}),multiple=(t,n)=>({val:t,other:n}),locals=t=>({val:t,other:val}),written=t=>(t++,{val:t}),pinned=input=>(eval(`input`),{val:input}),reserved=t=>({for:t});console.log(plain(1).val,collision(2).other,nested(3).read(),multiple(4,5).other),console.log(locals(6).val,written(7).val,pinned(8).val,reserved(10).for),console.log(authored(11).tag,expanded(12).doc);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":{"reserved":["val"]},"module":false,"ecma":2020}: code

```
var val=9;const plain=t=>({val:t}),authored=tag=>({tag}),expanded=t=>({doc:t}),collision=t=>({val:t,other:val}),nested=t=>({val:t,read:()=>val}),multiple=(t,n)=>({val:t,other:n}),locals=t=>({val:t,other:val}),written=t=>(t++,{val:t}),pinned=input=>(eval(`input`),{val:input}),reserved=t=>({for:t});console.log(plain(1).val,collision(2).other,nested(3).read(),multiple(4,5).other),console.log(locals(6).val,written(7).val,pinned(8).val,reserved(10).for),console.log(authored(11).tag,expanded(12).doc);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":{"keep_fnames":true},"module":false,"ecma":2020}: code

```
var val=9;const plain=t=>({val:t}),authored=t=>({tag:t}),expanded=t=>({doc:t}),collision=t=>({val:t,other:val}),nested=t=>({val:t,read:()=>val}),multiple=(t,n)=>({val:t,other:n}),locals=t=>({val:t,other:val}),written=t=>(t++,{val:t}),pinned=input=>(eval(`input`),{val:input}),reserved=t=>({for:t});console.log(plain(1).val,collision(2).other,nested(3).read(),multiple(4,5).other),console.log(locals(6).val,written(7).val,pinned(8).val,reserved(10).for),console.log(authored(11).tag,expanded(12).doc);
```

## prints {"mode":"copy"}: code

```
var val = 9;
const plain = input => ({ val: input });
const authored = tag => ({ tag });
const expanded = input => ({ doc: input });
const collision = input => ({ val: input, other: val });
const nested = input => ({ val: input, read: () => val });
const multiple = (input, other) => ({ val: input, other });
const locals = input => { var other = val; return { val: input, other }; };
const written = input => { input++; return { val: input }; };
const pinned = input => { eval("input"); return { val: input }; };
const reserved = input => ({ for: input });
console.log(plain(1).val, collision(2).other, nested(3).read(), multiple(4, 5).other);
console.log(locals(6).val, written(7).val, pinned(8).val, reserved(10).for);
console.log(authored(11).tag, expanded(12).doc);

```
