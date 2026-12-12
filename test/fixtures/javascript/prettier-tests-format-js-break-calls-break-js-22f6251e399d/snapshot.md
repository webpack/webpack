## tokenizes: tokens

```
name[0,1] ([1,2] name[2,3] ([3,4] name[4,5] ([5,6] ([6,7] )[7,8] =>[9,11] {[12,13] name[16,17] }[18,19] )[19,20] )[20,21] )[21,22] name[24,50] ([50,51] {[54,55] name[56,62] :[62,63] name[64,75] ,[75,76] name[77,88] :[88,89] name[90,101] [[101,102] name[102,111] ][111,112] }[113,114] ,[114,115] {[118,119] name[120,131] ,[131,132] name[133,154] }[155,156] )[157,158] name[160,186] ([186,187] num[190,194] ,[194,195] {[198,199] name[200,206] :[206,207] name[208,219] ,[219,220] name[221,232] :[232,233] name[234,245] [[245,246] name[246,255] ][255,256] }[257,258] ,[258,259] {[262,263] name[264,275] ,[275,276] name[277,298] }[299,300] )[301,302] name[304,330] ([330,331] {[334,335] name[336,342] :[342,343] name[344,355] ,[355,356] name[357,368] :[368,369] name[370,381] [[381,382] name[382,391] ][391,392] }[393,394] ,[394,395] num[398,402] ,[402,403] {[406,407] name[408,419] ,[419,420] name[421,442] }[443,444] )[445,446] function[448,456] name[457,469] ([469,470] name[470,473] )[473,474] {[475,476] return[479,485] name[486,489] ([489,490] name[490,493] )[493,494] .[499,500] name[500,504] ([504,505] name[512,516] =>[517,519] name[520,528] ([528,529] name[529,536] ([536,537] name[537,541] )[541,542] )[542,543] ,[543,544] name[551,556] =>[557,559] name[560,568] ([568,569] name[569,575] ([575,576] name[576,581] )[581,582] )[582,583] )[588,589] ;[589,590] }[591,592] const[594,599] name[600,614] =[615,616] name[617,619] .[619,620] name[620,624] ([624,625] name[628,629] =>[630,632] name[633,634] </>/<=/>=[635,636] num[637,639] ?[640,641] name[642,643] :[643,644] num[645,646] ,[646,647] name[650,651] =>[652,654] name[655,664] .[664,665] name[665,670] ([670,671] name[671,672] )[672,673] .[673,674] name[674,679] ([679,680] )[680,681] )[682,683] ;[683,684] name[686,692] ([692,693] new[693,696] name[697,722] ([722,723] [[723,724] num[724,725] ,[725,726] num[727,728] ][728,729] ,[729,730] [[731,732] num[732,733] ,[733,734] num[735,736] ][736,737] )[737,738] )[738,739] .[739,740] name[740,772] ([772,773] new[773,776] name[777,794] ([794,795] [[795,796] num[796,797] ,[797,798] num[799,800] ][800,801] ,[801,802] [[803,804] num[804,805] ,[805,806] num[807,808] ][808,809] )[809,810] )[810,811] ;[811,812] [[814,815] string[815,820|816,819]="red" ,[820,821] string[822,829|823,828]="white" ,[829,830] string[831,837|832,836]="blue" ,[837,838] string[839,846|840,845]="black" ,[846,847] string[848,857|849,856]="hotpink" ,[857,858] string[859,874|860,873]="rebeccapurple" ][874,875] .[875,876] name[876,882] ([882,883] ([886,887] name[887,896] ,[896,897] name[898,903] )[903,904] =>[905,907] {[908,909] return[914,920] name[921,930] .[930,931] name[931,937] ([937,938] name[938,943] )[943,944] ;[944,945] }[948,949] ,[949,950] [[953,954] ][954,955] )[956,957] ;[957,958] end=960
```

## parses: tree

```
Program[0,960] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: CallExpression[0,22]
      callee: Identifier[0,1] name="h"
      arguments: CallExpression[2,21]
        callee: Identifier[2,3] name="f"
        arguments: CallExpression[4,20]
          callee: Identifier[4,5] name="g"
          arguments: ArrowFunctionExpression[6,19]
            body: BlockStatement[12,19]
              body: ExpressionStatement[16,17]
                expression: Identifier[16,17] name="a"
  body[1]: ExpressionStatement[24,158]
    expression: CallExpression[24,158]
      callee: Identifier[24,50] name="deepCopyAndAsyncMapLeavesA"
      arguments[0]: ObjectExpression[54,114]
        properties[0]: Property[56,75] kind="init"
          key: Identifier[56,62] name="source"
          value: Identifier[64,75] name="sourceValue"
        properties[1]: Property[77,112] kind="init"
          key: Identifier[77,88] name="destination"
          value: MemberExpression[90,112] computed
            object: Identifier[90,101] name="destination"
            property: Identifier[102,111] name="sourceKey"
      arguments[1]: ObjectExpression[118,156]
        properties[0]: Property[120,131] shorthand kind="init"
          key: Identifier[120,131] name="valueMapper"
          value: Identifier[120,131] name="valueMapper"
        properties[1]: Property[133,154] shorthand kind="init"
          key: Identifier[133,154] name="overwriteExistingKeys"
          value: Identifier[133,154] name="overwriteExistingKeys"
  body[2]: ExpressionStatement[160,302]
    expression: CallExpression[160,302]
      callee: Identifier[160,186] name="deepCopyAndAsyncMapLeavesB"
      arguments[0]: Literal[190,194] value=1337 raw="1337"
      arguments[1]: ObjectExpression[198,258]
        properties[0]: Property[200,219] kind="init"
          key: Identifier[200,206] name="source"
          value: Identifier[208,219] name="sourceValue"
        properties[1]: Property[221,256] kind="init"
          key: Identifier[221,232] name="destination"
          value: MemberExpression[234,256] computed
            object: Identifier[234,245] name="destination"
            property: Identifier[246,255] name="sourceKey"
      arguments[2]: ObjectExpression[262,300]
        properties[0]: Property[264,275] shorthand kind="init"
          key: Identifier[264,275] name="valueMapper"
          value: Identifier[264,275] name="valueMapper"
        properties[1]: Property[277,298] shorthand kind="init"
          key: Identifier[277,298] name="overwriteExistingKeys"
          value: Identifier[277,298] name="overwriteExistingKeys"
  body[3]: ExpressionStatement[304,446]
    expression: CallExpression[304,446]
      callee: Identifier[304,330] name="deepCopyAndAsyncMapLeavesC"
      arguments[0]: ObjectExpression[334,394]
        properties[0]: Property[336,355] kind="init"
          key: Identifier[336,342] name="source"
          value: Identifier[344,355] name="sourceValue"
        properties[1]: Property[357,392] kind="init"
          key: Identifier[357,368] name="destination"
          value: MemberExpression[370,392] computed
            object: Identifier[370,381] name="destination"
            property: Identifier[382,391] name="sourceKey"
      arguments[1]: Literal[398,402] value=1337 raw="1337"
      arguments[2]: ObjectExpression[406,444]
        properties[0]: Property[408,419] shorthand kind="init"
          key: Identifier[408,419] name="valueMapper"
          value: Identifier[408,419] name="valueMapper"
        properties[1]: Property[421,442] shorthand kind="init"
          key: Identifier[421,442] name="overwriteExistingKeys"
          value: Identifier[421,442] name="overwriteExistingKeys"
  body[4]: FunctionDeclaration[448,592]
    id: Identifier[457,469] name="someFunction"
    params: Identifier[470,473] name="url"
    body: BlockStatement[475,592]
      body: ReturnStatement[479,590]
        argument: CallExpression[486,589]
          callee: MemberExpression[486,504]
            object: CallExpression[486,494]
              callee: Identifier[486,489] name="get"
              arguments: Identifier[490,493] name="url"
            property: Identifier[500,504] name="then"
          arguments[0]: ArrowFunctionExpression[512,543] expression
            params: Identifier[512,516] name="json"
            body: CallExpression[520,543]
              callee: Identifier[520,528] name="dispatch"
              arguments: CallExpression[529,542]
                callee: Identifier[529,536] name="success"
                arguments: Identifier[537,541] name="json"
          arguments[1]: ArrowFunctionExpression[551,583] expression
            params: Identifier[551,556] name="error"
            body: CallExpression[560,583]
              callee: Identifier[560,568] name="dispatch"
              arguments: CallExpression[569,582]
                callee: Identifier[569,575] name="failed"
                arguments: Identifier[576,581] name="error"
  body[5]: VariableDeclaration[594,684] kind="const"
    declarations: VariableDeclarator[600,683]
      id: Identifier[600,614] name="mapChargeItems"
      init: CallExpression[617,683]
        callee: MemberExpression[617,624]
          object: Identifier[617,619] name="fp"
          property: Identifier[620,624] name="flow"
        arguments[0]: ArrowFunctionExpression[628,646] expression
          params: Identifier[628,629] name="l"
          body: ConditionalExpression[633,646]
            test: BinaryExpression[633,639] operator="<"
              left: Identifier[633,634] name="l"
              right: Literal[637,639] value=10 raw="10"
            consequent: Identifier[642,643] name="l"
            alternate: Literal[645,646] value=1 raw="1"
        arguments[1]: ArrowFunctionExpression[650,681] expression
          params: Identifier[650,651] name="l"
          body: CallExpression[655,681]
            callee: MemberExpression[655,679]
              object: CallExpression[655,673]
                callee: MemberExpression[655,670]
                  object: Identifier[655,664] name="Immutable"
                  property: Identifier[665,670] name="Range"
                arguments: Identifier[671,672] name="l"
              property: Identifier[674,679] name="toMap"
  body[6]: ExpressionStatement[686,812]
    expression: CallExpression[686,811]
      callee: MemberExpression[686,772]
        object: CallExpression[686,739]
          callee: Identifier[686,692] name="expect"
          arguments: NewExpression[693,738]
            callee: Identifier[697,722] name="LongLongLongLongLongRange"
            arguments[0]: ArrayExpression[723,729]
              elements[0]: Literal[724,725] value=0 raw="0"
              elements[1]: Literal[727,728] value=0 raw="0"
            arguments[1]: ArrayExpression[731,737]
              elements[0]: Literal[732,733] value=0 raw="0"
              elements[1]: Literal[735,736] value=0 raw="0"
        property: Identifier[740,772] name="toEqualAtomLongLongLongLongRange"
      arguments: NewExpression[773,810]
        callee: Identifier[777,794] name="LongLongLongRange"
        arguments[0]: ArrayExpression[795,801]
          elements[0]: Literal[796,797] value=0 raw="0"
          elements[1]: Literal[799,800] value=0 raw="0"
        arguments[1]: ArrayExpression[803,809]
          elements[0]: Literal[804,805] value=0 raw="0"
          elements[1]: Literal[807,808] value=0 raw="0"
  body[7]: ExpressionStatement[814,958]
    expression: CallExpression[814,957]
      callee: MemberExpression[814,882]
        object: ArrayExpression[814,875]
          elements[0]: Literal[815,820] value="red" raw="\"red\""
          elements[1]: Literal[822,829] value="white" raw="\"white\""
          elements[2]: Literal[831,837] value="blue" raw="\"blue\""
          elements[3]: Literal[839,846] value="black" raw="\"black\""
          elements[4]: Literal[848,857] value="hotpink" raw="\"hotpink\""
          elements[5]: Literal[859,874] value="rebeccapurple" raw="\"rebeccapurple\""
        property: Identifier[876,882] name="reduce"
      arguments[0]: ArrowFunctionExpression[886,949]
        params[0]: Identifier[887,896] name="allColors"
        params[1]: Identifier[898,903] name="color"
        body: BlockStatement[908,949]
          body: ReturnStatement[914,945]
            argument: CallExpression[921,944]
              callee: MemberExpression[921,937]
                object: Identifier[921,930] name="allColors"
                property: Identifier[931,937] name="concat"
              arguments: Identifier[938,943] name="color"
      arguments[1]: ArrayExpression[953,955]
```

## prints {"mode":"beautify"}: code

```
h(
  f(
    g(
      () => {
        a;
      }
    )
  )
);
deepCopyAndAsyncMapLeavesA(
  { source: sourceValue, destination: destination[sourceKey] },
  { valueMapper: valueMapper, overwriteExistingKeys: overwriteExistingKeys }
);
deepCopyAndAsyncMapLeavesB(
  1337,
  { source: sourceValue, destination: destination[sourceKey] },
  { valueMapper: valueMapper, overwriteExistingKeys: overwriteExistingKeys }
);
deepCopyAndAsyncMapLeavesC(
  { source: sourceValue, destination: destination[sourceKey] },
  1337,
  { valueMapper: valueMapper, overwriteExistingKeys: overwriteExistingKeys }
);
function someFunction(url) {
  return get(url).then(
    json => dispatch(success(json)),
    error => dispatch(failed(error))
  );
}
const mapChargeItems =
  fp.flow(l => l < 10 ? l : 1, l => Immutable.Range(l).toMap());
expect(new LongLongLongLongLongRange([0, 0], [0, 0]))
  .toEqualAtomLongLongLongLongRange(new LongLongLongRange([0, 0], [0, 0]));
["red", "white", "blue", "black", "hotpink", "rebeccapurple"].reduce(
  (allColors, color) => allColors.concat(color),
  []
);
```

## prints {"mode":"minify"}: code

```
h(f(g(()=>{a})));deepCopyAndAsyncMapLeavesA({source:sourceValue,destination:destination[sourceKey]},{valueMapper:valueMapper,overwriteExistingKeys:overwriteExistingKeys});deepCopyAndAsyncMapLeavesB(1337,{source:sourceValue,destination:destination[sourceKey]},{valueMapper:valueMapper,overwriteExistingKeys:overwriteExistingKeys});deepCopyAndAsyncMapLeavesC({source:sourceValue,destination:destination[sourceKey]},1337,{valueMapper:valueMapper,overwriteExistingKeys:overwriteExistingKeys});function someFunction(url){return get(url).then(json=>dispatch(success(json)),error=>dispatch(failed(error)))}const mapChargeItems=fp.flow(l=>l<10?l:1,l=>Immutable.Range(l).toMap());expect(new LongLongLongLongLongRange([0,0],[0,0])).toEqualAtomLongLongLongLongRange(new LongLongLongRange([0,0],[0,0]));["red","white","blue","black","hotpink","rebeccapurple"].reduce((allColors,color)=>allColors.concat(color),[]);
```

## prints {"mode":"copy"}: code

```
h(f(g(() => {
  a
})))

deepCopyAndAsyncMapLeavesA(
  { source: sourceValue, destination: destination[sourceKey] },
  { valueMapper, overwriteExistingKeys }
)

deepCopyAndAsyncMapLeavesB(
  1337,
  { source: sourceValue, destination: destination[sourceKey] },
  { valueMapper, overwriteExistingKeys }
)

deepCopyAndAsyncMapLeavesC(
  { source: sourceValue, destination: destination[sourceKey] },
  1337,
  { valueMapper, overwriteExistingKeys }
)

function someFunction(url) {
  return get(url)
    .then(
      json => dispatch(success(json)),
      error => dispatch(failed(error))
    );
}

const mapChargeItems = fp.flow(
  l => l < 10 ? l: 1,
  l => Immutable.Range(l).toMap()
);

expect(new LongLongLongLongLongRange([0, 0], [0, 0])).toEqualAtomLongLongLongLongRange(new LongLongLongRange([0, 0], [0, 0]));

["red", "white", "blue", "black", "hotpink", "rebeccapurple"].reduce(
  (allColors, color) => {
    return allColors.concat(color);
  },
  []
);


```
