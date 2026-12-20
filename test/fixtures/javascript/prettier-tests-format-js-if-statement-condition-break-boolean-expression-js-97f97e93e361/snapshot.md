## tokenizes: tokens

```
if[0,2] ([3,4] name[4,11] ([11,12] name[15,19] .[19,20] name[20,24] ==/!=/===/!==[25,28] string[29,47|30,46]="ImportExpression" ||[48,50] name[53,57] .[57,58] name[58,62] ==/!=/===/!==[63,66] string[67,81|68,80]="TSImportType" ||[82,84] name[87,91] .[91,92] name[92,96] ==/!=/===/!==[97,100] string[101,128|102,127]="TSExternalModuleReference" )[128,129] )[129,130] ;[130,131] while[133,138] ([139,140] name[140,147] ([147,148] name[151,155] .[155,156] name[156,160] ==/!=/===/!==[161,164] string[165,183|166,182]="ImportExpression" &&[184,186] name[189,193] .[193,194] name[194,198] ==/!=/===/!==[199,202] string[203,217|204,216]="TSImportType" &&[218,220] name[223,227] .[227,228] name[228,232] ==/!=/===/!==[233,236] string[237,264|238,263]="TSExternalModuleReference" )[264,265] )[265,266] ;[266,267] do[269,271] {[272,273] }[273,274] while[275,280] ([281,282] name[282,289] ([289,290] name[293,297] .[297,298] name[298,302] ==/!=/===/!==[303,306] string[307,325|308,324]="ImportExpression" ??[326,328] name[331,335] .[335,336] name[336,340] ==/!=/===/!==[341,344] string[345,359|346,358]="TSImportType" ??[360,362] name[365,369] .[369,370] name[370,374] ==/!=/===/!==[375,378] string[379,406|380,405]="TSExternalModuleReference" )[406,407] )[407,408] ;[408,409] if[411,413] ([414,415] !/~[415,416] !/~[416,417] !/~[417,418] name[418,425] ([425,426] name[429,433] .[433,434] name[434,438] ==/!=/===/!==[439,442] string[443,461|444,460]="ImportExpression" ||[462,464] name[467,471] .[471,472] name[472,476] ==/!=/===/!==[477,480] string[481,495|482,494]="TSImportType" ||[496,498] name[501,505] .[505,506] name[506,510] ==/!=/===/!==[511,514] string[515,542|516,541]="TSExternalModuleReference" )[542,543] )[543,544] ;[544,545] if[547,549] ([550,551] !/~[551,552] name[552,559] ([559,560] !/~[560,561] !/~[561,562] name[562,569] ([569,570] name[573,577] .[577,578] name[578,582] ==/!=/===/!==[583,586] string[587,605|588,604]="ImportExpression" ||[606,608] name[611,615] .[615,616] name[616,620] ==/!=/===/!==[621,624] string[625,639|626,638]="TSImportType" ||[640,642] name[645,649] .[649,650] name[650,654] ==/!=/===/!==[655,658] string[659,686|660,685]="TSExternalModuleReference" )[686,687] )[687,688] )[688,689] ;[689,690] if[692,694] ([695,696] comment[697,707|699,707|697,699]// name[708,715] ([715,716] name[719,723] .[723,724] name[724,728] ==/!=/===/!==[729,732] string[733,751|734,750]="ImportExpression" ||[752,754] name[757,761] .[761,762] name[762,766] ==/!=/===/!==[767,770] string[771,785|772,784]="TSImportType" ||[786,788] name[791,795] .[795,796] name[796,800] ==/!=/===/!==[801,804] string[805,832|806,831]="TSExternalModuleReference" )[832,833] )[833,834] ;[834,835] if[837,839] ([840,841] name[841,848] comment[849,859|851,859|849,851]// ([860,861] name[864,868] .[868,869] name[869,873] ==/!=/===/!==[874,877] string[878,896|879,895]="ImportExpression" ||[897,899] name[902,906] .[906,907] name[907,911] ==/!=/===/!==[912,915] string[916,930|917,929]="TSImportType" ||[931,933] name[936,940] .[940,941] name[941,945] ==/!=/===/!==[946,949] string[950,977|951,976]="TSExternalModuleReference" )[977,978] )[978,979] ;[979,980] if[982,984] ([985,986] name[986,993] ?.[993,995] ([996,997] name[1000,1004] .[1004,1005] name[1005,1009] ==/!=/===/!==[1010,1013] string[1014,1032|1015,1031]="ImportExpression" ||[1033,1035] name[1038,1042] .[1042,1043] name[1043,1047] ==/!=/===/!==[1048,1051] string[1052,1066|1053,1065]="TSImportType" ||[1067,1069] name[1072,1076] .[1076,1077] name[1077,1081] ==/!=/===/!==[1082,1085] string[1086,1113|1087,1112]="TSExternalModuleReference" )[1113,1114] )[1114,1115] ;[1115,1116] end=1118
```

## parses: tree

```
Program[0,1118] sourceType="module"
  body[0]: IfStatement[0,131]
    test: CallExpression[4,129]
      callee: Identifier[4,11] name="Boolean"
      arguments: LogicalExpression[15,128] operator="||"
        left: LogicalExpression[15,81] operator="||"
          left: BinaryExpression[15,47] operator="==="
            left: MemberExpression[15,24]
              object: Identifier[15,19] name="node"
              property: Identifier[20,24] name="type"
            right: Literal[29,47] value="ImportExpression" raw="\"ImportExpression\""
          right: BinaryExpression[53,81] operator="==="
            left: MemberExpression[53,62]
              object: Identifier[53,57] name="node"
              property: Identifier[58,62] name="type"
            right: Literal[67,81] value="TSImportType" raw="\"TSImportType\""
        right: BinaryExpression[87,128] operator="==="
          left: MemberExpression[87,96]
            object: Identifier[87,91] name="node"
            property: Identifier[92,96] name="type"
          right: Literal[101,128] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[130,131]
  body[1]: WhileStatement[133,267]
    test: CallExpression[140,265]
      callee: Identifier[140,147] name="Boolean"
      arguments: LogicalExpression[151,264] operator="&&"
        left: LogicalExpression[151,217] operator="&&"
          left: BinaryExpression[151,183] operator="==="
            left: MemberExpression[151,160]
              object: Identifier[151,155] name="node"
              property: Identifier[156,160] name="type"
            right: Literal[165,183] value="ImportExpression" raw="\"ImportExpression\""
          right: BinaryExpression[189,217] operator="==="
            left: MemberExpression[189,198]
              object: Identifier[189,193] name="node"
              property: Identifier[194,198] name="type"
            right: Literal[203,217] value="TSImportType" raw="\"TSImportType\""
        right: BinaryExpression[223,264] operator="==="
          left: MemberExpression[223,232]
            object: Identifier[223,227] name="node"
            property: Identifier[228,232] name="type"
          right: Literal[237,264] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    body: EmptyStatement[266,267]
  body[2]: DoWhileStatement[269,409]
    body: BlockStatement[272,274]
    test: CallExpression[282,407]
      callee: Identifier[282,289] name="Boolean"
      arguments: LogicalExpression[293,406] operator="??"
        left: LogicalExpression[293,359] operator="??"
          left: BinaryExpression[293,325] operator="==="
            left: MemberExpression[293,302]
              object: Identifier[293,297] name="node"
              property: Identifier[298,302] name="type"
            right: Literal[307,325] value="ImportExpression" raw="\"ImportExpression\""
          right: BinaryExpression[331,359] operator="==="
            left: MemberExpression[331,340]
              object: Identifier[331,335] name="node"
              property: Identifier[336,340] name="type"
            right: Literal[345,359] value="TSImportType" raw="\"TSImportType\""
        right: BinaryExpression[365,406] operator="==="
          left: MemberExpression[365,374]
            object: Identifier[365,369] name="node"
            property: Identifier[370,374] name="type"
          right: Literal[379,406] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
  body[3]: IfStatement[411,545]
    test: UnaryExpression[415,543] prefix operator="!"
      argument: UnaryExpression[416,543] prefix operator="!"
        argument: UnaryExpression[417,543] prefix operator="!"
          argument: CallExpression[418,543]
            callee: Identifier[418,425] name="Boolean"
            arguments: LogicalExpression[429,542] operator="||"
              left: LogicalExpression[429,495] operator="||"
                left: BinaryExpression[429,461] operator="==="
                  left: MemberExpression[429,438]
                    object: Identifier[429,433] name="node"
                    property: Identifier[434,438] name="type"
                  right: Literal[443,461] value="ImportExpression" raw="\"ImportExpression\""
                right: BinaryExpression[467,495] operator="==="
                  left: MemberExpression[467,476]
                    object: Identifier[467,471] name="node"
                    property: Identifier[472,476] name="type"
                  right: Literal[481,495] value="TSImportType" raw="\"TSImportType\""
              right: BinaryExpression[501,542] operator="==="
                left: MemberExpression[501,510]
                  object: Identifier[501,505] name="node"
                  property: Identifier[506,510] name="type"
                right: Literal[515,542] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[544,545]
  body[4]: IfStatement[547,690]
    test: UnaryExpression[551,688] prefix operator="!"
      argument: CallExpression[552,688]
        callee: Identifier[552,559] name="Boolean"
        arguments: UnaryExpression[560,687] prefix operator="!"
          argument: UnaryExpression[561,687] prefix operator="!"
            argument: CallExpression[562,687]
              callee: Identifier[562,569] name="Boolean"
              arguments: LogicalExpression[573,686] operator="||"
                left: LogicalExpression[573,639] operator="||"
                  left: BinaryExpression[573,605] operator="==="
                    left: MemberExpression[573,582]
                      object: Identifier[573,577] name="node"
                      property: Identifier[578,582] name="type"
                    right: Literal[587,605] value="ImportExpression" raw="\"ImportExpression\""
                  right: BinaryExpression[611,639] operator="==="
                    left: MemberExpression[611,620]
                      object: Identifier[611,615] name="node"
                      property: Identifier[616,620] name="type"
                    right: Literal[625,639] value="TSImportType" raw="\"TSImportType\""
                right: BinaryExpression[645,686] operator="==="
                  left: MemberExpression[645,654]
                    object: Identifier[645,649] name="node"
                    property: Identifier[650,654] name="type"
                  right: Literal[659,686] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[689,690]
  body[5]: IfStatement[692,835]
    test: CallExpression[708,833]
      callee: Identifier[708,715] name="Boolean"
      arguments: LogicalExpression[719,832] operator="||"
        left: LogicalExpression[719,785] operator="||"
          left: BinaryExpression[719,751] operator="==="
            left: MemberExpression[719,728]
              object: Identifier[719,723] name="node"
              property: Identifier[724,728] name="type"
            right: Literal[733,751] value="ImportExpression" raw="\"ImportExpression\""
          right: BinaryExpression[757,785] operator="==="
            left: MemberExpression[757,766]
              object: Identifier[757,761] name="node"
              property: Identifier[762,766] name="type"
            right: Literal[771,785] value="TSImportType" raw="\"TSImportType\""
        right: BinaryExpression[791,832] operator="==="
          left: MemberExpression[791,800]
            object: Identifier[791,795] name="node"
            property: Identifier[796,800] name="type"
          right: Literal[805,832] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[834,835]
  body[6]: IfStatement[837,980]
    test: CallExpression[841,978]
      callee: Identifier[841,848] name="Boolean"
      arguments: LogicalExpression[864,977] operator="||"
        left: LogicalExpression[864,930] operator="||"
          left: BinaryExpression[864,896] operator="==="
            left: MemberExpression[864,873]
              object: Identifier[864,868] name="node"
              property: Identifier[869,873] name="type"
            right: Literal[878,896] value="ImportExpression" raw="\"ImportExpression\""
          right: BinaryExpression[902,930] operator="==="
            left: MemberExpression[902,911]
              object: Identifier[902,906] name="node"
              property: Identifier[907,911] name="type"
            right: Literal[916,930] value="TSImportType" raw="\"TSImportType\""
        right: BinaryExpression[936,977] operator="==="
          left: MemberExpression[936,945]
            object: Identifier[936,940] name="node"
            property: Identifier[941,945] name="type"
          right: Literal[950,977] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[979,980]
  body[7]: IfStatement[982,1116]
    test: ChainExpression[986,1114]
      expression: CallExpression[986,1114] optional
        callee: Identifier[986,993] name="Boolean"
        arguments: LogicalExpression[1000,1113] operator="||"
          left: LogicalExpression[1000,1066] operator="||"
            left: BinaryExpression[1000,1032] operator="==="
              left: MemberExpression[1000,1009]
                object: Identifier[1000,1004] name="node"
                property: Identifier[1005,1009] name="type"
              right: Literal[1014,1032] value="ImportExpression" raw="\"ImportExpression\""
            right: BinaryExpression[1038,1066] operator="==="
              left: MemberExpression[1038,1047]
                object: Identifier[1038,1042] name="node"
                property: Identifier[1043,1047] name="type"
              right: Literal[1052,1066] value="TSImportType" raw="\"TSImportType\""
          right: BinaryExpression[1072,1113] operator="==="
            left: MemberExpression[1072,1081]
              object: Identifier[1072,1076] name="node"
              property: Identifier[1077,1081] name="type"
            right: Literal[1086,1113] value="TSExternalModuleReference" raw="\"TSExternalModuleReference\""
    consequent: EmptyStatement[1115,1116]
```

## prints {"mode":"beautify"}: code

```
if (
  Boolean(
    node.type === "ImportExpression" || node.type === "TSImportType" ||
      node.type === "TSExternalModuleReference"
  )
) ;

while (
  Boolean(
    node.type === "ImportExpression" && node.type === "TSImportType" &&
      node.type === "TSExternalModuleReference"
  )
) ;

do {} while (
  Boolean(
    node.type === "ImportExpression" ?? node.type === "TSImportType" ??
      node.type === "TSExternalModuleReference"
  )
);

if (
  !!!Boolean(
    node.type === "ImportExpression" || node.type === "TSImportType" ||
      node.type === "TSExternalModuleReference"
  )
) ;

if (
  !Boolean(
    !!Boolean(
      node.type === "ImportExpression" || node.type === "TSImportType" ||
        node.type === "TSExternalModuleReference"
    )
  )
) ;

if (
  Boolean(
    node.type === "ImportExpression" || node.type === "TSImportType" ||
      node.type === "TSExternalModuleReference"
  )
) ;

if (
  Boolean(
    node.type === "ImportExpression" || node.type === "TSImportType" ||
      node.type === "TSExternalModuleReference"
  )
) ;

if (
  Boolean?.(
    node.type === "ImportExpression" || node.type === "TSImportType" ||
      node.type === "TSExternalModuleReference"
  )
) ;
```

## prints {"mode":"minify"}: code

```
if(Boolean(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference"));while(Boolean(node.type==="ImportExpression"&&node.type==="TSImportType"&&node.type==="TSExternalModuleReference"));do{}while(Boolean(node.type==="ImportExpression"??node.type==="TSImportType"??node.type==="TSExternalModuleReference"));if(!!!Boolean(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference"));if(!Boolean(!!Boolean(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference")));if(Boolean(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference"));if(Boolean(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference"));if(Boolean?.(node.type==="ImportExpression"||node.type==="TSImportType"||node.type==="TSExternalModuleReference"));
```

## prints {"mode":"copy"}: code

```
if (Boolean(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference"));

while (Boolean(
  node.type === "ImportExpression" &&
  node.type === "TSImportType" &&
  node.type === "TSExternalModuleReference"));

do {} while (Boolean(
  node.type === "ImportExpression" ??
  node.type === "TSImportType" ??
  node.type === "TSExternalModuleReference"));

if (!!!Boolean(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference"));

if (!Boolean(!!Boolean(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference")));

if ( // comment
Boolean(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference"));

if (Boolean // comment
(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference"));

if (Boolean?.
(
  node.type === "ImportExpression" ||
  node.type === "TSImportType" ||
  node.type === "TSExternalModuleReference"));


```
