## tokenizes: tokens

```
comment[0,70|2,70|0,2]// function[71,79] name[80,84] ([84,85] name[85,90] )[90,91] {[92,93] return[95,101] [[102,103] name[106,111] ==/!=/===/!==[112,115] name[116,125] ?[126,127] void[128,132] num[133,134] :[135,136] name[137,142] ,[142,143] name[146,151] ==/!=/===/!==[152,155] null[156,160] ?[161,162] name[163,168] :[169,170] null[171,175] ,[175,176] ([179,180] name[180,185] ==/!=/===/!==[186,189] string[190,193|191,192]="x" ?[194,195] string[196,199|197,198]="x" :[200,201] name[202,207] )[207,208] +/-[209,210] string[211,214|212,213]="!" ][216,217] ;[217,218] }[219,220] comment[221,289|223,289|221,223]// function[290,298] name[299,303] ([303,304] name[304,309] ,[309,310] name[311,316] )[316,317] {[318,319] return[321,327] [[328,329] name[329,334] ==/!=/===/!==[335,338] num[339,340] ?[341,342] num[343,344] :[345,346] name[347,352] ,[352,353] name[354,359] ==/!=/===/!==[360,363] num[364,365] ?[366,367] num[368,369] :[370,371] name[372,377] ,[377,378] name[379,384] ==/!=/===/!==[385,388] name[389,394] ?[395,396] name[397,402] :[403,404] name[405,410] ][410,411] ;[411,412] }[413,414] name[415,422] .[422,423] name[423,426] ([426,427] name[427,431] ([431,432] name[432,441] )[441,442] ,[442,443] name[444,448] ([448,449] null[449,453] )[453,454] ,[454,455] name[456,460] ([460,461] string[461,464|462,463]="x" )[464,465] ,[465,466] name[467,471] ([471,472] num[472,473] )[473,474] )[474,475] ;[475,476] name[477,484] .[484,485] name[485,488] ([488,489] name[489,493] ([493,494] +/-[494,495] num[495,496] ,[496,497] num[498,499] )[499,500] ,[500,501] name[502,506] ([506,507] num[507,508] ,[508,509] num[510,511] )[511,512] ,[512,513] name[514,518] ([518,519] num[519,520] ,[520,521] num[522,523] )[523,524] )[524,525] ;[525,526] name[527,534] .[534,535] name[535,538] ([538,539] name[539,545] .[545,546] name[546,548] ([548,549] name[549,553] ([553,554] +/-[554,555] num[555,556] ,[556,557] num[558,559] )[559,560] [[560,561] num[561,562] ][562,563] ,[563,564] num[565,566] )[566,567] )[567,568] ;[568,569] end=570
```

## parses: tree

```
Program[0,570] sourceType="module"
  body[0]: FunctionDeclaration[71,220]
    id: Identifier[80,84] name="same"
    params: Identifier[85,90] name="value"
    body: BlockStatement[92,220]
      body: ReturnStatement[95,218]
        argument: ArrayExpression[102,217]
          elements[0]: ConditionalExpression[106,142]
            test: BinaryExpression[106,125] operator="==="
              left: Identifier[106,111] name="value"
              right: Identifier[116,125] name="undefined"
            consequent: UnaryExpression[128,134] prefix operator="void"
              argument: Literal[133,134] value=0 raw="0"
            alternate: Identifier[137,142] name="value"
          elements[1]: ConditionalExpression[146,175]
            test: BinaryExpression[146,160] operator="!=="
              left: Identifier[146,151] name="value"
              right: Literal[156,160] raw="null"
            consequent: Identifier[163,168] name="value"
            alternate: Literal[171,175] raw="null"
          elements[2]: BinaryExpression[179,214] operator="+"
            left: ConditionalExpression[180,207]
              test: BinaryExpression[180,193] operator="==="
                left: Identifier[180,185] name="value"
                right: Literal[190,193] value="x" raw="\"x\""
              consequent: Literal[196,199] value="x" raw="\"x\""
              alternate: Identifier[202,207] name="value"
            right: Literal[211,214] value="!" raw="\"!\""
  body[1]: FunctionDeclaration[290,414]
    id: Identifier[299,303] name="kept"
    params[0]: Identifier[304,309] name="value"
    params[1]: Identifier[311,316] name="other"
    body: BlockStatement[318,414]
      body: ReturnStatement[321,412]
        argument: ArrayExpression[328,411]
          elements[0]: ConditionalExpression[329,352]
            test: BinaryExpression[329,340] operator="==="
              left: Identifier[329,334] name="value"
              right: Literal[339,340] value=0 raw="0"
            consequent: Literal[343,344] value=0 raw="0"
            alternate: Identifier[347,352] name="value"
          elements[1]: ConditionalExpression[354,377]
            test: BinaryExpression[354,365] operator="==="
              left: Identifier[354,359] name="value"
              right: Literal[364,365] value=1 raw="1"
            consequent: Literal[368,369] value=2 raw="2"
            alternate: Identifier[372,377] name="value"
          elements[2]: ConditionalExpression[379,410]
            test: BinaryExpression[379,394] operator="==="
              left: Identifier[379,384] name="value"
              right: Identifier[389,394] name="other"
            consequent: Identifier[397,402] name="other"
            alternate: Identifier[405,410] name="value"
  body[2]: ExpressionStatement[415,476]
    expression: CallExpression[415,475]
      callee: MemberExpression[415,426]
        object: Identifier[415,422] name="console"
        property: Identifier[423,426] name="log"
      arguments[0]: CallExpression[427,442]
        callee: Identifier[427,431] name="same"
        arguments: Identifier[432,441] name="undefined"
      arguments[1]: CallExpression[444,454]
        callee: Identifier[444,448] name="same"
        arguments: Literal[449,453] raw="null"
      arguments[2]: CallExpression[456,465]
        callee: Identifier[456,460] name="same"
        arguments: Literal[461,464] value="x" raw="\"x\""
      arguments[3]: CallExpression[467,474]
        callee: Identifier[467,471] name="same"
        arguments: Literal[472,473] value=3 raw="3"
  body[3]: ExpressionStatement[477,526]
    expression: CallExpression[477,525]
      callee: MemberExpression[477,488]
        object: Identifier[477,484] name="console"
        property: Identifier[485,488] name="log"
      arguments[0]: CallExpression[489,500]
        callee: Identifier[489,493] name="kept"
        arguments[0]: UnaryExpression[494,496] prefix operator="-"
          argument: Literal[495,496] value=0 raw="0"
        arguments[1]: Literal[498,499] value=1 raw="1"
      arguments[1]: CallExpression[502,512]
        callee: Identifier[502,506] name="kept"
        arguments[0]: Literal[507,508] value=1 raw="1"
        arguments[1]: Literal[510,511] value=1 raw="1"
      arguments[2]: CallExpression[514,524]
        callee: Identifier[514,518] name="kept"
        arguments[0]: Literal[519,520] value=2 raw="2"
        arguments[1]: Literal[522,523] value=2 raw="2"
  body[4]: ExpressionStatement[527,569]
    expression: CallExpression[527,568]
      callee: MemberExpression[527,538]
        object: Identifier[527,534] name="console"
        property: Identifier[535,538] name="log"
      arguments: CallExpression[539,567]
        callee: MemberExpression[539,548]
          object: Identifier[539,545] name="Object"
          property: Identifier[546,548] name="is"
        arguments[0]: MemberExpression[549,563] computed
          object: CallExpression[549,560]
            callee: Identifier[549,553] name="kept"
            arguments[0]: UnaryExpression[554,556] prefix operator="-"
              argument: Literal[555,556] value=0 raw="0"
            arguments[1]: Literal[558,559] value=1 raw="1"
          property: Literal[561,562] value=0 raw="0"
        arguments[1]: Literal[565,566] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
function same(value) {
  return [
    value === undefined ? void 0 : value,
    value !== null ? value : null,
    (value === "x" ? "x" : value) + "!"
  ];
}
function kept(value, other) {
  return [
    value === 0 ? 0 : value,
    value === 1 ? 2 : value,
    value === other ? other : value
  ];
}
console.log(same(undefined), same(null), same("x"), same(3));
console.log(kept(-0, 1), kept(1, 1), kept(2, 2));
console.log(Object.is(kept(-0, 1)[0], 0));
```

## prints {"mode":"minify"}: code

```
function same(value){return[value===undefined?void 0:value,value!==null?value:null,(value==="x"?"x":value)+"!"]}function kept(value,other){return[value===0?0:value,value===1?2:value,value===other?other:value]}console.log(same(undefined),same(null),same("x"),same(3));console.log(kept(-0,1),kept(1,1),kept(2,2));console.log(Object.is(kept(-0,1)[0],0));
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
function same(value){return[value,value,value+"!"]}function kept(value,other){return[value===0?0:value,value===1?2:value,value===other?other:value]}console.log(same(void 0),same(null),same("x"),same(3)),console.log(kept(-0,1),kept(1,1),kept(2,2)),console.log(Object.is(kept(-0,1)[0],0));
```

## prints {"mode":"minify","compress":{}}: code

```
function same(e){return[e,e,e+"!"]}function kept(e,l){return[e===0?0:e,e===1?2:e,e===l?l:e]}console.log(same(void 0),same(null),same("x"),same(3)),console.log(kept(-0,1),kept(1,1),kept(2,2)),console.log(Object.is(kept(-0,1)[0],0));
```

## prints {"mode":"minify","compress":{"passes":2},"mangle":false}: code

```
function same(value){return[value,value,value+"!"]}function kept(value,other){return[value===0?0:value,value===1?2:value,value===other?other:value]}console.log(same(void 0),same(null),same("x"),same(3)),console.log(kept(-0,1),kept(1,1),kept(2,2)),console.log(Object.is(kept(-0,1)[0],0));
```

## prints {"mode":"copy"}: code

```
// `x===c?c:x` gives `x` either way: where the test holds, `x` is `c`.
function same(value) {
	return [
		value === undefined ? void 0 : value,
		value !== null ? value : null,
		(value === "x" ? "x" : value) + "!"
	];
}
// `0` and `-0` compare equal, and another constant or name differs.
function kept(value, other) {
	return [value === 0 ? 0 : value, value === 1 ? 2 : value, value === other ? other : value];
}
console.log(same(undefined), same(null), same("x"), same(3));
console.log(kept(-0, 1), kept(1, 1), kept(2, 2));
console.log(Object.is(kept(-0, 1)[0], 0));

```
