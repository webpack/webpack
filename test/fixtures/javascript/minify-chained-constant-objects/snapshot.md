## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] const[16,21] name[22,29] =[30,31] {[32,33] name[34,38] :[38,39] string[40,47|41,46]="items" ,[47,48] name[49,60] :[60,61] string[62,70|63,69]="review" }[71,72] ;[72,73] const[75,80] name[81,87] =[88,89] {[90,91] name[92,97] :[97,98] string[99,108|100,107]="Revenue" ,[108,109] name[110,114] :[114,115] name[116,123] .[123,124] name[124,128] ,[128,129] name[130,141] :[141,142] name[143,150] .[150,151] name[151,162] }[163,164] ;[164,165] name[167,174] .[174,175] name[175,178] ([178,179] name[179,185] .[185,186] name[186,190] ==/!=/===/!==[191,194] string[195,200|196,199]="USD" ?[201,202] string[203,213|204,212]="currency" :[214,215] string[216,222|217,221]="unit" ,[222,223] name[224,230] .[230,231] name[231,242] ,[242,243] name[244,250] .[250,251] name[251,256] )[256,257] ;[257,258] }[259,260] )[260,261] ([261,262] )[262,263] ;[263,264] ([265,266] function[266,274] ([275,276] )[276,277] {[278,279] const[281,286] name[287,294] =[295,296] {[297,298] name[299,303] :[303,304] string[305,312|306,311]="items" }[313,314] ;[314,315] name[317,324] .[324,325] name[325,329] =[330,331] string[332,339|333,338]="hours" ;[339,340] const[342,347] name[348,352] =[353,354] {[355,356] name[357,361] :[361,362] name[363,370] .[370,371] name[371,375] }[376,377] ;[377,378] name[380,387] .[387,388] name[388,391] ([391,392] name[392,396] .[396,397] name[397,401] ,[401,402] name[403,407] .[407,408] name[408,412] )[412,413] ;[413,414] }[415,416] )[416,417] ([417,418] )[418,419] ;[419,420] ([421,422] function[422,430] ([431,432] )[432,433] {[434,435] const[437,442] name[443,449] =[450,451] {[452,453] name[454,458] :[458,459] string[460,467|461,466]="items" }[468,469] ;[469,470] name[472,482] .[482,483] name[483,489] =[490,491] name[492,498] ;[498,499] const[501,506] name[507,511] =[512,513] {[514,515] name[516,520] :[520,521] name[522,528] .[528,529] name[529,533] }[534,535] ;[535,536] name[538,545] .[545,546] name[546,549] ([549,550] name[550,554] .[554,555] name[555,559] ,[559,560] name[561,565] .[565,566] name[566,570] )[570,571] ;[571,572] }[573,574] )[574,575] ([575,576] )[576,577] ;[577,578] end=579
```

## parses: tree

```
Program[0,579] sourceType="module"
  body[0]: ExpressionStatement[0,264]
    expression: CallExpression[0,263]
      callee: FunctionExpression[1,260]
        body: BlockStatement[13,260]
          body[0]: VariableDeclaration[16,73] kind="const"
            declarations: VariableDeclarator[22,72]
              id: Identifier[22,29] name="profile"
              init: ObjectExpression[32,72]
                properties[0]: Property[34,47] kind="init"
                  key: Identifier[34,38] name="unit"
                  value: Literal[40,47] value="items" raw="\"items\""
                properties[1]: Property[49,70] kind="init"
                  key: Identifier[49,60] name="recordLabel"
                  value: Literal[62,70] value="review" raw="\"review\""
          body[1]: VariableDeclaration[75,165] kind="const"
            declarations: VariableDeclarator[81,164]
              id: Identifier[81,87] name="labels"
              init: ObjectExpression[90,164]
                properties[0]: Property[92,108] kind="init"
                  key: Identifier[92,97] name="title"
                  value: Literal[99,108] value="Revenue" raw="\"Revenue\""
                properties[1]: Property[110,128] kind="init"
                  key: Identifier[110,114] name="unit"
                  value: MemberExpression[116,128]
                    object: Identifier[116,123] name="profile"
                    property: Identifier[124,128] name="unit"
                properties[2]: Property[130,162] kind="init"
                  key: Identifier[130,141] name="recordLabel"
                  value: MemberExpression[143,162]
                    object: Identifier[143,150] name="profile"
                    property: Identifier[151,162] name="recordLabel"
          body[2]: ExpressionStatement[167,258]
            expression: CallExpression[167,257]
              callee: MemberExpression[167,178]
                object: Identifier[167,174] name="console"
                property: Identifier[175,178] name="log"
              arguments[0]: ConditionalExpression[179,222]
                test: BinaryExpression[179,200] operator="==="
                  left: MemberExpression[179,190]
                    object: Identifier[179,185] name="labels"
                    property: Identifier[186,190] name="unit"
                  right: Literal[195,200] value="USD" raw="\"USD\""
                consequent: Literal[203,213] value="currency" raw="\"currency\""
                alternate: Literal[216,222] value="unit" raw="\"unit\""
              arguments[1]: MemberExpression[224,242]
                object: Identifier[224,230] name="labels"
                property: Identifier[231,242] name="recordLabel"
              arguments[2]: MemberExpression[244,256]
                object: Identifier[244,250] name="labels"
                property: Identifier[251,256] name="title"
  body[1]: ExpressionStatement[265,420]
    expression: CallExpression[265,419]
      callee: FunctionExpression[266,416]
        body: BlockStatement[278,416]
          body[0]: VariableDeclaration[281,315] kind="const"
            declarations: VariableDeclarator[287,314]
              id: Identifier[287,294] name="written"
              init: ObjectExpression[297,314]
                properties: Property[299,312] kind="init"
                  key: Identifier[299,303] name="unit"
                  value: Literal[305,312] value="items" raw="\"items\""
          body[1]: ExpressionStatement[317,340]
            expression: AssignmentExpression[317,339] operator="="
              left: MemberExpression[317,329]
                object: Identifier[317,324] name="written"
                property: Identifier[325,329] name="unit"
              right: Literal[332,339] value="hours" raw="\"hours\""
          body[2]: VariableDeclaration[342,378] kind="const"
            declarations: VariableDeclarator[348,377]
              id: Identifier[348,352] name="copy"
              init: ObjectExpression[355,377]
                properties: Property[357,375] kind="init"
                  key: Identifier[357,361] name="unit"
                  value: MemberExpression[363,375]
                    object: Identifier[363,370] name="written"
                    property: Identifier[371,375] name="unit"
          body[3]: ExpressionStatement[380,414]
            expression: CallExpression[380,413]
              callee: MemberExpression[380,391]
                object: Identifier[380,387] name="console"
                property: Identifier[388,391] name="log"
              arguments[0]: MemberExpression[392,401]
                object: Identifier[392,396] name="copy"
                property: Identifier[397,401] name="unit"
              arguments[1]: MemberExpression[403,412]
                object: Identifier[403,407] name="copy"
                property: Identifier[408,412] name="unit"
  body[2]: ExpressionStatement[421,578]
    expression: CallExpression[421,577]
      callee: FunctionExpression[422,574]
        body: BlockStatement[434,574]
          body[0]: VariableDeclaration[437,470] kind="const"
            declarations: VariableDeclarator[443,469]
              id: Identifier[443,449] name="handed"
              init: ObjectExpression[452,469]
                properties: Property[454,467] kind="init"
                  key: Identifier[454,458] name="unit"
                  value: Literal[460,467] value="items" raw="\"items\""
          body[1]: ExpressionStatement[472,499]
            expression: AssignmentExpression[472,498] operator="="
              left: MemberExpression[472,489]
                object: Identifier[472,482] name="globalThis"
                property: Identifier[483,489] name="handed"
              right: Identifier[492,498] name="handed"
          body[2]: VariableDeclaration[501,536] kind="const"
            declarations: VariableDeclarator[507,535]
              id: Identifier[507,511] name="copy"
              init: ObjectExpression[514,535]
                properties: Property[516,533] kind="init"
                  key: Identifier[516,520] name="unit"
                  value: MemberExpression[522,533]
                    object: Identifier[522,528] name="handed"
                    property: Identifier[529,533] name="unit"
          body[3]: ExpressionStatement[538,572]
            expression: CallExpression[538,571]
              callee: MemberExpression[538,549]
                object: Identifier[538,545] name="console"
                property: Identifier[546,549] name="log"
              arguments[0]: MemberExpression[550,559]
                object: Identifier[550,554] name="copy"
                property: Identifier[555,559] name="unit"
              arguments[1]: MemberExpression[561,570]
                object: Identifier[561,565] name="copy"
                property: Identifier[566,570] name="unit"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    const profile = { unit: "items", recordLabel: "review" };
    const labels = {
      title: "Revenue",
      unit: profile.unit,
      recordLabel: profile.recordLabel,
    };
    console.log(
      labels.unit === "USD" ? "currency" : "unit",
      labels.recordLabel,
      labels.title
    );
  }
)();
(
  function () {
    const written = { unit: "items" };
    written.unit = "hours";
    const copy = { unit: written.unit };
    console.log(copy.unit, copy.unit);
  }
)();
(
  function () {
    const handed = { unit: "items" };
    globalThis.handed = handed;
    const copy = { unit: handed.unit };
    console.log(copy.unit, copy.unit);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){const profile={unit:"items",recordLabel:"review"};const labels={title:"Revenue",unit:profile.unit,recordLabel:profile.recordLabel};console.log(labels.unit==="USD"?"currency":"unit",labels.recordLabel,labels.title)})();(function(){const written={unit:"items"};written.unit="hours";const copy={unit:written.unit};console.log(copy.unit,copy.unit)})();(function(){const handed={unit:"items"};globalThis.handed=handed;const copy={unit:handed.unit};console.log(copy.unit,copy.unit)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("unit","review","Revenue");{let written={unit:"items"};written.unit="hours";let copy={unit:written.unit};console.log(copy.unit,copy.unit)}{let handed={unit:"items"};globalThis.handed=handed;let copy={unit:handed.unit};console.log(copy.unit,copy.unit)}
```

## prints {"mode":"copy"}: code

```
(function () {
	const profile = { unit: "items", recordLabel: "review" };
	const labels = { title: "Revenue", unit: profile.unit, recordLabel: profile.recordLabel };
	console.log(labels.unit === "USD" ? "currency" : "unit", labels.recordLabel, labels.title);
})();
(function () {
	const written = { unit: "items" };
	written.unit = "hours";
	const copy = { unit: written.unit };
	console.log(copy.unit, copy.unit);
})();
(function () {
	const handed = { unit: "items" };
	globalThis.handed = handed;
	const copy = { unit: handed.unit };
	console.log(copy.unit, copy.unit);
})();

```
