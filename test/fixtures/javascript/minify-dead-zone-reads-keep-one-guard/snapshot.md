## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,32] ([32,33] name[33,36] )[36,37] {[38,39] try[42,45] {[46,47] return[51,57] name[58,61] ([61,62] )[62,63] ;[63,64] }[67,68] catch[69,74] ([75,76] name[76,81] )[81,82] {[83,84] return[88,94] name[95,100] .[100,101] name[101,105] ;[105,106] }[109,110] }[112,113] const[115,120] name[121,126] =[127,128] name[129,138] ([138,139] )[139,140] ;[140,141] name[143,150] .[150,151] name[151,154] ([154,155] name[158,165] ([165,166] name[166,170] )[170,171] ,[171,172] name[175,182] ([182,183] name[183,196] )[196,197] ,[197,198] name[201,208] ([208,209] name[209,222] )[222,223] ,[223,224] name[227,234] ([234,235] name[235,240] )[240,241] ,[241,242] name[245,252] ([252,253] name[253,262] )[262,263] )[265,266] ;[266,267] const[269,274] name[275,281] =[282,283] {[284,285] name[286,291] :[291,292] string[293,302|294,301]="Revenue" ,[302,303] name[304,315] :[315,316] string[317,325|318,324]="review" }[326,327] ;[327,328] const[330,335] name[336,348] =[349,350] {[351,352] name[353,358] :[358,359] string[360,366|361,365]="Cost" ,[366,367] name[368,379] :[379,380] string[381,388|382,387]="draft" }[389,390] ;[390,391] const[393,398] name[399,411] =[412,413] {[414,415] name[416,421] :[421,422] string[423,431|424,430]="Profit" ,[431,432] name[433,444] :[444,445] string[446,453|447,452]="final" }[454,455] ;[455,456] const[458,463] name[464,475] =[476,477] {[478,479] name[480,485] :[485,486] string[487,493|488,492]="Loss" ,[493,494] name[495,506] :[506,507] string[508,514|509,513]="open" }[515,516] ;[516,517] const[519,524] name[525,536] =[537,538] {[539,540] name[541,546] :[546,547] string[548,551|549,550]="S" ,[551,552] name[553,564] :[564,565] string[566,569|567,568]="r" }[570,571] ;[571,572] const[574,579] name[580,590] =[591,592] name[593,604] .[604,605] name[605,616] ;[616,617] function[619,627] name[628,637] ([637,638] )[638,639] {[640,641] return[644,650] [[651,652] name[652,663] .[663,664] name[664,669] ,[669,670] name[671,682] .[682,683] name[683,694] ][694,695] ;[695,696] }[698,699] function[701,709] name[710,714] ([714,715] )[715,716] {[717,718] return[721,727] [[728,729] name[729,735] .[735,736] name[736,741] ,[741,742] name[743,749] .[749,750] name[750,761] ,[761,762] name[763,769] .[769,770] name[770,781] ][781,782] ;[782,783] }[785,786] function[788,796] name[797,810] ([810,811] )[811,812] {[813,814] if[817,819] ([820,821] name[821,825] .[825,826] name[826,832] ([832,833] )[833,834] </>/<=/>=[835,836] num[837,838] )[838,839] name[840,852] .[852,853] name[853,858] ;[858,859] return[862,868] name[869,881] .[881,882] name[882,893] +/-[894,895] name[896,908] .[908,909] name[909,920] ;[920,921] }[923,924] function[926,934] name[935,948] ([948,949] )[949,950] {[951,952] name[955,967] .[967,968] name[968,973] ;[973,974] return[977,983] name[984,989] ([989,990] )[990,991] ;[991,992] function[995,1003] name[1004,1009] ([1009,1010] )[1010,1011] {[1012,1013] return[1017,1023] name[1024,1036] .[1036,1037] name[1037,1048] ;[1048,1049] }[1052,1053] }[1055,1056] function[1058,1066] name[1067,1076] ([1076,1077] )[1077,1078] {[1079,1080] return[1083,1089] ([1090,1091] )[1091,1092] =>[1093,1095] [[1096,1097] name[1101,1112] .[1112,1113] name[1113,1118] ,[1118,1119] name[1123,1134] .[1134,1135] name[1135,1146] ,[1146,1147] name[1151,1162] .[1162,1163] name[1163,1174] ][1177,1178] ;[1178,1179] }[1181,1182] name[1184,1191] .[1191,1192] name[1192,1195] ([1195,1196] name[1196,1200] ([1200,1201] )[1201,1202] ,[1202,1203] name[1204,1217] ([1217,1218] )[1218,1219] ,[1219,1220] name[1221,1234] ([1234,1235] )[1235,1236] ,[1236,1237] name[1238,1243] ([1243,1244] )[1244,1245] ,[1245,1246] name[1247,1256] ([1256,1257] )[1257,1258] ,[1258,1259] name[1260,1270] )[1270,1271] ;[1271,1272] }[1273,1274] )[1274,1275] ([1275,1276] )[1276,1277] ;[1277,1278] end=1279
```

## parses: tree

```
Program[0,1279] sourceType="module"
  body: ExpressionStatement[0,1278]
    expression: CallExpression[0,1277]
      callee: FunctionExpression[1,1274]
        body: BlockStatement[13,1274]
          body[0]: FunctionDeclaration[16,113]
            id: Identifier[25,32] name="attempt"
            params: Identifier[33,36] name="run"
            body: BlockStatement[38,113]
              body: TryStatement[42,110]
                block: BlockStatement[46,68]
                  body: ReturnStatement[51,64]
                    argument: CallExpression[58,63]
                      callee: Identifier[58,61] name="run"
                handler: CatchClause[69,110]
                  param: Identifier[76,81] name="error"
                  body: BlockStatement[83,110]
                    body: ReturnStatement[88,106]
                      argument: MemberExpression[95,105]
                        object: Identifier[95,100] name="error"
                        property: Identifier[101,105] name="name"
          body[1]: VariableDeclaration[115,141] kind="const"
            declarations: VariableDeclarator[121,140]
              id: Identifier[121,126] name="arrow"
              init: CallExpression[129,140]
                callee: Identifier[129,138] name="makeArrow"
          body[2]: ExpressionStatement[143,267]
            expression: CallExpression[143,266]
              callee: MemberExpression[143,154]
                object: Identifier[143,150] name="console"
                property: Identifier[151,154] name="log"
              arguments[0]: CallExpression[158,171]
                callee: Identifier[158,165] name="attempt"
                arguments: Identifier[166,170] name="read"
              arguments[1]: CallExpression[175,197]
                callee: Identifier[175,182] name="attempt"
                arguments: Identifier[183,196] name="guardInBranch"
              arguments[2]: CallExpression[201,223]
                callee: Identifier[201,208] name="attempt"
                arguments: Identifier[209,222] name="guardInNested"
              arguments[3]: CallExpression[227,241]
                callee: Identifier[227,234] name="attempt"
                arguments: Identifier[235,240] name="arrow"
              arguments[4]: CallExpression[245,263]
                callee: Identifier[245,252] name="attempt"
                arguments: Identifier[253,262] name="readShort"
          body[3]: VariableDeclaration[269,328] kind="const"
            declarations: VariableDeclarator[275,327]
              id: Identifier[275,281] name="labels"
              init: ObjectExpression[284,327]
                properties[0]: Property[286,302] kind="init"
                  key: Identifier[286,291] name="title"
                  value: Literal[293,302] value="Revenue" raw="\"Revenue\""
                properties[1]: Property[304,325] kind="init"
                  key: Identifier[304,315] name="recordLabel"
                  value: Literal[317,325] value="review" raw="\"review\""
          body[4]: VariableDeclaration[330,391] kind="const"
            declarations: VariableDeclarator[336,390]
              id: Identifier[336,348] name="branchLabels"
              init: ObjectExpression[351,390]
                properties[0]: Property[353,366] kind="init"
                  key: Identifier[353,358] name="title"
                  value: Literal[360,366] value="Cost" raw="\"Cost\""
                properties[1]: Property[368,388] kind="init"
                  key: Identifier[368,379] name="recordLabel"
                  value: Literal[381,388] value="draft" raw="\"draft\""
          body[5]: VariableDeclaration[393,456] kind="const"
            declarations: VariableDeclarator[399,455]
              id: Identifier[399,411] name="nestedLabels"
              init: ObjectExpression[414,455]
                properties[0]: Property[416,431] kind="init"
                  key: Identifier[416,421] name="title"
                  value: Literal[423,431] value="Profit" raw="\"Profit\""
                properties[1]: Property[433,453] kind="init"
                  key: Identifier[433,444] name="recordLabel"
                  value: Literal[446,453] value="final" raw="\"final\""
          body[6]: VariableDeclaration[458,517] kind="const"
            declarations: VariableDeclarator[464,516]
              id: Identifier[464,475] name="arrowLabels"
              init: ObjectExpression[478,516]
                properties[0]: Property[480,493] kind="init"
                  key: Identifier[480,485] name="title"
                  value: Literal[487,493] value="Loss" raw="\"Loss\""
                properties[1]: Property[495,514] kind="init"
                  key: Identifier[495,506] name="recordLabel"
                  value: Literal[508,514] value="open" raw="\"open\""
          body[7]: VariableDeclaration[519,572] kind="const"
            declarations: VariableDeclarator[525,571]
              id: Identifier[525,536] name="shortLabels"
              init: ObjectExpression[539,571]
                properties[0]: Property[541,551] kind="init"
                  key: Identifier[541,546] name="title"
                  value: Literal[548,551] value="S" raw="\"S\""
                properties[1]: Property[553,569] kind="init"
                  key: Identifier[553,564] name="recordLabel"
                  value: Literal[566,569] value="r" raw="\"r\""
          body[8]: VariableDeclaration[574,617] kind="const"
            declarations: VariableDeclarator[580,616]
              id: Identifier[580,590] name="shortFirst"
              init: MemberExpression[593,616]
                object: Identifier[593,604] name="shortLabels"
                property: Identifier[605,616] name="recordLabel"
          body[9]: FunctionDeclaration[619,699]
            id: Identifier[628,637] name="readShort"
            body: BlockStatement[640,699]
              body: ReturnStatement[644,696]
                argument: ArrayExpression[651,695]
                  elements[0]: MemberExpression[652,669]
                    object: Identifier[652,663] name="shortLabels"
                    property: Identifier[664,669] name="title"
                  elements[1]: MemberExpression[671,694]
                    object: Identifier[671,682] name="shortLabels"
                    property: Identifier[683,694] name="recordLabel"
          body[10]: FunctionDeclaration[701,786]
            id: Identifier[710,714] name="read"
            body: BlockStatement[717,786]
              body: ReturnStatement[721,783]
                argument: ArrayExpression[728,782]
                  elements[0]: MemberExpression[729,741]
                    object: Identifier[729,735] name="labels"
                    property: Identifier[736,741] name="title"
                  elements[1]: MemberExpression[743,761]
                    object: Identifier[743,749] name="labels"
                    property: Identifier[750,761] name="recordLabel"
                  elements[2]: MemberExpression[763,781]
                    object: Identifier[763,769] name="labels"
                    property: Identifier[770,781] name="recordLabel"
          body[11]: FunctionDeclaration[788,924]
            id: Identifier[797,810] name="guardInBranch"
            body: BlockStatement[813,924]
              body[0]: IfStatement[817,859]
                test: BinaryExpression[821,838] operator=">"
                  left: CallExpression[821,834]
                    callee: MemberExpression[821,832]
                      object: Identifier[821,825] name="Math"
                      property: Identifier[826,832] name="random"
                  right: Literal[837,838] value=2 raw="2"
                consequent: ExpressionStatement[840,859]
                  expression: MemberExpression[840,858]
                    object: Identifier[840,852] name="branchLabels"
                    property: Identifier[853,858] name="title"
              body[1]: ReturnStatement[862,921]
                argument: BinaryExpression[869,920] operator="+"
                  left: MemberExpression[869,893]
                    object: Identifier[869,881] name="branchLabels"
                    property: Identifier[882,893] name="recordLabel"
                  right: MemberExpression[896,920]
                    object: Identifier[896,908] name="branchLabels"
                    property: Identifier[909,920] name="recordLabel"
          body[12]: FunctionDeclaration[926,1056]
            id: Identifier[935,948] name="guardInNested"
            body: BlockStatement[951,1056]
              body[0]: ExpressionStatement[955,974]
                expression: MemberExpression[955,973]
                  object: Identifier[955,967] name="nestedLabels"
                  property: Identifier[968,973] name="title"
              body[1]: ReturnStatement[977,992]
                argument: CallExpression[984,991]
                  callee: Identifier[984,989] name="inner"
              body[2]: FunctionDeclaration[995,1053]
                id: Identifier[1004,1009] name="inner"
                body: BlockStatement[1012,1053]
                  body: ReturnStatement[1017,1049]
                    argument: MemberExpression[1024,1048]
                      object: Identifier[1024,1036] name="nestedLabels"
                      property: Identifier[1037,1048] name="recordLabel"
          body[13]: FunctionDeclaration[1058,1182]
            id: Identifier[1067,1076] name="makeArrow"
            body: BlockStatement[1079,1182]
              body: ReturnStatement[1083,1179]
                argument: ArrowFunctionExpression[1090,1178] expression
                  body: ArrayExpression[1096,1178]
                    elements[0]: MemberExpression[1101,1118]
                      object: Identifier[1101,1112] name="arrowLabels"
                      property: Identifier[1113,1118] name="title"
                    elements[1]: MemberExpression[1123,1146]
                      object: Identifier[1123,1134] name="arrowLabels"
                      property: Identifier[1135,1146] name="recordLabel"
                    elements[2]: MemberExpression[1151,1174]
                      object: Identifier[1151,1162] name="arrowLabels"
                      property: Identifier[1163,1174] name="recordLabel"
          body[14]: ExpressionStatement[1184,1272]
            expression: CallExpression[1184,1271]
              callee: MemberExpression[1184,1195]
                object: Identifier[1184,1191] name="console"
                property: Identifier[1192,1195] name="log"
              arguments[0]: CallExpression[1196,1202]
                callee: Identifier[1196,1200] name="read"
              arguments[1]: CallExpression[1204,1219]
                callee: Identifier[1204,1217] name="guardInBranch"
              arguments[2]: CallExpression[1221,1236]
                callee: Identifier[1221,1234] name="guardInNested"
              arguments[3]: CallExpression[1238,1245]
                callee: Identifier[1238,1243] name="arrow"
              arguments[4]: CallExpression[1247,1258]
                callee: Identifier[1247,1256] name="readShort"
              arguments[5]: Identifier[1260,1270] name="shortFirst"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    function attempt(run) {
      try {
        return run();
      } catch (error) {
        return error.name;
      }
    }
    const arrow = makeArrow();
    console.log(
      attempt(read),
      attempt(guardInBranch),
      attempt(guardInNested),
      attempt(arrow),
      attempt(readShort)
    );
    const labels = { title: "Revenue", recordLabel: "review" };
    const branchLabels = { title: "Cost", recordLabel: "draft" };
    const nestedLabels = { title: "Profit", recordLabel: "final" };
    const arrowLabels = { title: "Loss", recordLabel: "open" };
    const shortLabels = { title: "S", recordLabel: "r" };
    const shortFirst = shortLabels.recordLabel;
    function readShort() {
      return [shortLabels.title, shortLabels.recordLabel];
    }
    function read() {
      return [labels.title, labels.recordLabel, labels.recordLabel];
    }
    function guardInBranch() {
      if (Math.random() > 2) branchLabels.title;
      return branchLabels.recordLabel + branchLabels.recordLabel;
    }
    function guardInNested() {
      nestedLabels.title;
      return inner();
      function inner() {
        return nestedLabels.recordLabel;
      }
    }
    function makeArrow() {
      return () => [
        arrowLabels.title,
        arrowLabels.recordLabel,
        arrowLabels.recordLabel
      ];
    }
    console.log(
      read(),
      guardInBranch(),
      guardInNested(),
      arrow(),
      readShort(),
      shortFirst
    );
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function attempt(run){try{return run()}catch(error){return error.name}}const arrow=makeArrow();console.log(attempt(read),attempt(guardInBranch),attempt(guardInNested),attempt(arrow),attempt(readShort));const labels={title:"Revenue",recordLabel:"review"};const branchLabels={title:"Cost",recordLabel:"draft"};const nestedLabels={title:"Profit",recordLabel:"final"};const arrowLabels={title:"Loss",recordLabel:"open"};const shortLabels={title:"S",recordLabel:"r"};const shortFirst=shortLabels.recordLabel;function readShort(){return[shortLabels.title,shortLabels.recordLabel]}function read(){return[labels.title,labels.recordLabel,labels.recordLabel]}function guardInBranch(){if(Math.random()>2)branchLabels.title;return branchLabels.recordLabel+branchLabels.recordLabel}function guardInNested(){nestedLabels.title;return inner();function inner(){return nestedLabels.recordLabel}}function makeArrow(){return()=>[arrowLabels.title,arrowLabels.recordLabel,arrowLabels.recordLabel]}console.log(read(),guardInBranch(),guardInNested(),arrow(),readShort(),shortFirst)})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
!function(){function attempt(run){try{return run()}catch(error){return error.name}}let arrow=()=>[arrowLabels,"open","open"];console.log(attempt(read),attempt(guardInBranch),attempt(guardInNested),attempt(arrow),attempt(readShort));let labels="Revenue",branchLabels={title:"Cost",recordLabel:"draft"},nestedLabels={title:"Profit",recordLabel:"final"},arrowLabels="Loss",shortLabels="S",shortFirst="r";function readShort(){return[shortLabels,"r"]}function read(){return[labels,"review","review"]}function guardInBranch(){return Math.random()>2&&branchLabels.title,branchLabels.recordLabel+branchLabels.recordLabel}function guardInNested(){return nestedLabels.title,nestedLabels.recordLabel}console.log(read(),guardInBranch(),guardInNested(),arrow(),readShort(),shortFirst)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	function attempt(run) {
		try {
			return run();
		} catch (error) {
			return error.name;
		}
	}
	const arrow = makeArrow();
	console.log(
		attempt(read),
		attempt(guardInBranch),
		attempt(guardInNested),
		attempt(arrow),
		attempt(readShort)
	);
	const labels = { title: "Revenue", recordLabel: "review" };
	const branchLabels = { title: "Cost", recordLabel: "draft" };
	const nestedLabels = { title: "Profit", recordLabel: "final" };
	const arrowLabels = { title: "Loss", recordLabel: "open" };
	const shortLabels = { title: "S", recordLabel: "r" };
	const shortFirst = shortLabels.recordLabel;
	function readShort() {
		return [shortLabels.title, shortLabels.recordLabel];
	}
	function read() {
		return [labels.title, labels.recordLabel, labels.recordLabel];
	}
	function guardInBranch() {
		if (Math.random() > 2) branchLabels.title;
		return branchLabels.recordLabel + branchLabels.recordLabel;
	}
	function guardInNested() {
		nestedLabels.title;
		return inner();
		function inner() {
			return nestedLabels.recordLabel;
		}
	}
	function makeArrow() {
		return () => [
			arrowLabels.title,
			arrowLabels.recordLabel,
			arrowLabels.recordLabel
		];
	}
	console.log(read(), guardInBranch(), guardInNested(), arrow(), readShort(), shortFirst);
})();

```
