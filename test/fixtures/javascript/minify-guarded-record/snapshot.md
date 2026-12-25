## tokenizes: tokens

```
function[0,8] name[9,14] ([14,15] name[15,20] )[20,21] {[22,23] var[25,28] name[29,34] ,[34,35] name[36,42] ;[42,43] for[45,48] ([49,50] name[50,53] name[54,59] =[60,61] num[62,63] ;[63,64] name[65,70] </>/<=/>=[71,72] name[73,78] .[78,79] name[79,85] ;[85,86] name[87,92] ++/--[92,94] )[94,95] {[96,97] name[100,105] =[106,107] name[108,113] [[113,114] name[114,119] ][119,120] ;[120,121] name[124,130] =[131,132] {[133,134] name[135,138] :[138,139] [[140,141] ][141,142] }[143,144] ;[144,145] if[148,150] ([151,152] typeof[152,158] name[159,164] ==/!=/===/!==[165,168] string[169,177|170,176]="string" )[177,178] {[179,180] name[184,190] .[190,191] name[191,195] =[196,197] name[198,203] ;[203,204] }[207,208] else[209,213] if[214,216] ([217,218] name[218,223] .[223,224] name[224,228] )[228,229] {[230,231] name[235,241] .[241,242] name[242,245] .[245,246] name[246,250] ([250,251] string[251,259|252,258]="object" )[259,260] ;[260,261] name[265,271] .[271,272] name[272,276] =[277,278] name[279,284] .[284,285] name[285,289] ;[289,290] }[293,294] else[295,299] {[300,301] continue[305,313] ;[313,314] }[317,318] if[321,323] ([324,325] !/~[325,326] name[326,332] .[332,333] name[333,337] )[337,338] {[339,340] if[344,346] ([347,348] name[348,354] .[354,355] name[355,359] .[359,360] name[360,370] ([370,371] string[371,374|372,373]="a" )[374,375] )[375,376] {[377,378] name[383,389] .[389,390] name[390,394] =[395,396] string[397,405|398,404]="starts" ;[405,406] }[410,411] else[412,416] {[417,418] if[423,425] ([426,427] !/~[427,428] name[428,434] .[434,435] name[435,438] .[438,439] name[439,443] ([443,444] string[444,451|445,450]="other" )[451,452] )[452,453] {[454,455] }[455,456] name[461,467] .[467,468] name[468,472] =[473,474] string[475,481|476,480]="ends" ;[481,482] }[486,487] }[490,491] name[494,501] .[501,502] name[502,505] ([505,506] name[506,512] .[512,513] name[513,517] ,[517,518] name[519,525] .[525,526] name[526,530] ,[530,531] name[532,538] .[538,539] name[539,542] .[542,543] name[543,547] ([547,548] string[548,551|549,550]="," )[551,552] )[552,553] ;[553,554] }[556,557] }[558,559] name[560,565] ([565,566] [[566,567] string[567,572|568,571]="abc" ,[572,573] string[574,579|575,578]="bbb" ,[579,580] {[581,582] }[582,583] ,[583,584] {[585,586] name[587,590] name[591,595] ([595,596] )[596,597] {[598,599] name[600,607] .[607,608] name[608,611] ([611,612] string[612,618|613,617]="read" )[618,619] ;[619,620] return[621,627] string[628,633|629,632]="xyz" ;[633,634] }[635,636] }[637,638] ][638,639] )[639,640] ;[640,641] end=642
```

## parses: tree

```
Program[0,642] sourceType="module"
  body[0]: FunctionDeclaration[0,559]
    id: Identifier[9,14] name="visit"
    params: Identifier[15,20] name="items"
    body: BlockStatement[22,559]
      body[0]: VariableDeclaration[25,43] kind="var"
        declarations[0]: VariableDeclarator[29,34]
          id: Identifier[29,34] name="entry"
        declarations[1]: VariableDeclarator[36,42]
          id: Identifier[36,42] name="record"
      body[1]: ForStatement[45,557]
        init: VariableDeclaration[50,63] kind="let"
          declarations: VariableDeclarator[54,63]
            id: Identifier[54,59] name="index"
            init: Literal[62,63] value=0 raw="0"
        test: BinaryExpression[65,85] operator="<"
          left: Identifier[65,70] name="index"
          right: MemberExpression[73,85]
            object: Identifier[73,78] name="items"
            property: Identifier[79,85] name="length"
        update: UpdateExpression[87,94] operator="++"
          argument: Identifier[87,92] name="index"
        body: BlockStatement[96,557]
          body[0]: ExpressionStatement[100,121]
            expression: AssignmentExpression[100,120] operator="="
              left: Identifier[100,105] name="entry"
              right: MemberExpression[108,120] computed
                object: Identifier[108,113] name="items"
                property: Identifier[114,119] name="index"
          body[1]: ExpressionStatement[124,145]
            expression: AssignmentExpression[124,144] operator="="
              left: Identifier[124,130] name="record"
              right: ObjectExpression[133,144]
                properties: Property[135,142] kind="init"
                  key: Identifier[135,138] name="log"
                  value: ArrayExpression[140,142]
          body[2]: IfStatement[148,318]
            test: BinaryExpression[152,177] operator="==="
              left: UnaryExpression[152,164] prefix operator="typeof"
                argument: Identifier[159,164] name="entry"
              right: Literal[169,177] value="string" raw="\"string\""
            consequent: BlockStatement[179,208]
              body: ExpressionStatement[184,204]
                expression: AssignmentExpression[184,203] operator="="
                  left: MemberExpression[184,195]
                    object: Identifier[184,190] name="record"
                    property: Identifier[191,195] name="name"
                  right: Identifier[198,203] name="entry"
            alternate: IfStatement[214,318]
              test: MemberExpression[218,228]
                object: Identifier[218,223] name="entry"
                property: Identifier[224,228] name="name"
              consequent: BlockStatement[230,294]
                body[0]: ExpressionStatement[235,261]
                  expression: CallExpression[235,260]
                    callee: MemberExpression[235,250]
                      object: MemberExpression[235,245]
                        object: Identifier[235,241] name="record"
                        property: Identifier[242,245] name="log"
                      property: Identifier[246,250] name="push"
                    arguments: Literal[251,259] value="object" raw="\"object\""
                body[1]: ExpressionStatement[265,290]
                  expression: AssignmentExpression[265,289] operator="="
                    left: MemberExpression[265,276]
                      object: Identifier[265,271] name="record"
                      property: Identifier[272,276] name="name"
                    right: MemberExpression[279,289]
                      object: Identifier[279,284] name="entry"
                      property: Identifier[285,289] name="name"
              alternate: BlockStatement[300,318]
                body: ContinueStatement[305,314]
          body[3]: IfStatement[321,491]
            test: UnaryExpression[325,337] prefix operator="!"
              argument: MemberExpression[326,337]
                object: Identifier[326,332] name="record"
                property: Identifier[333,337] name="type"
            consequent: BlockStatement[339,491]
              body: IfStatement[344,487]
                test: CallExpression[348,375]
                  callee: MemberExpression[348,370]
                    object: MemberExpression[348,359]
                      object: Identifier[348,354] name="record"
                      property: Identifier[355,359] name="name"
                    property: Identifier[360,370] name="startsWith"
                  arguments: Literal[371,374] value="a" raw="\"a\""
                consequent: BlockStatement[377,411]
                  body: ExpressionStatement[383,406]
                    expression: AssignmentExpression[383,405] operator="="
                      left: MemberExpression[383,394]
                        object: Identifier[383,389] name="record"
                        property: Identifier[390,394] name="type"
                      right: Literal[397,405] value="starts" raw="\"starts\""
                alternate: BlockStatement[417,487]
                  body[0]: IfStatement[423,456]
                    test: UnaryExpression[427,452] prefix operator="!"
                      argument: CallExpression[428,452]
                        callee: MemberExpression[428,443]
                          object: MemberExpression[428,438]
                            object: Identifier[428,434] name="record"
                            property: Identifier[435,438] name="log"
                          property: Identifier[439,443] name="push"
                        arguments: Literal[444,451] value="other" raw="\"other\""
                    consequent: BlockStatement[454,456]
                  body[1]: ExpressionStatement[461,482]
                    expression: AssignmentExpression[461,481] operator="="
                      left: MemberExpression[461,472]
                        object: Identifier[461,467] name="record"
                        property: Identifier[468,472] name="type"
                      right: Literal[475,481] value="ends" raw="\"ends\""
          body[4]: ExpressionStatement[494,554]
            expression: CallExpression[494,553]
              callee: MemberExpression[494,505]
                object: Identifier[494,501] name="console"
                property: Identifier[502,505] name="log"
              arguments[0]: MemberExpression[506,517]
                object: Identifier[506,512] name="record"
                property: Identifier[513,517] name="name"
              arguments[1]: MemberExpression[519,530]
                object: Identifier[519,525] name="record"
                property: Identifier[526,530] name="type"
              arguments[2]: CallExpression[532,552]
                callee: MemberExpression[532,547]
                  object: MemberExpression[532,542]
                    object: Identifier[532,538] name="record"
                    property: Identifier[539,542] name="log"
                  property: Identifier[543,547] name="join"
                arguments: Literal[548,551] value="," raw="\",\""
  body[1]: ExpressionStatement[560,641]
    expression: CallExpression[560,640]
      callee: Identifier[560,565] name="visit"
      arguments: ArrayExpression[566,639]
        elements[0]: Literal[567,572] value="abc" raw="\"abc\""
        elements[1]: Literal[574,579] value="bbb" raw="\"bbb\""
        elements[2]: ObjectExpression[581,583]
        elements[3]: ObjectExpression[585,638]
          properties: Property[587,636] kind="get"
            key: Identifier[591,595] name="name"
            value: FunctionExpression[595,636]
              body: BlockStatement[598,636]
                body[0]: ExpressionStatement[600,620]
                  expression: CallExpression[600,619]
                    callee: MemberExpression[600,611]
                      object: Identifier[600,607] name="console"
                      property: Identifier[608,611] name="log"
                    arguments: Literal[612,618] value="read" raw="\"read\""
                body[1]: ReturnStatement[621,634]
                  argument: Literal[628,633] value="xyz" raw="\"xyz\""
```

## prints {"mode":"beautify"}: code

```
function visit(items) {
  var entry, record;
  for (let index = 0; index < items.length; index++) {
    entry = items[index];
    record = { log: [] };
    if (typeof entry === "string") {
      record.name = entry;
    } else if (entry.name) {
      record.log.push("object");
      record.name = entry.name;
    } else {
      continue;
    }
    if (!record.type) {
      if (record.name.startsWith("a")) {
        record.type = "starts";
      } else {
        if (!record.log.push("other")) {}
        record.type = "ends";
      }
    }
    console.log(record.name, record.type, record.log.join(","));
  }
}
visit(
  [
    "abc",
    "bbb",
    {},
    {
      get name() {
        console.log("read");
        return "xyz";
      },
    }
  ]
);
```

## prints {"mode":"minify"}: code

```
function visit(items){var entry,record;for(let index=0;index<items.length;index++){entry=items[index];record={log:[]};if(typeof entry==="string"){record.name=entry}else if(entry.name){record.log.push("object");record.name=entry.name}else{continue}if(!record.type){if(record.name.startsWith("a")){record.type="starts"}else{if(!record.log.push("other")){}record.type="ends"}}console.log(record.name,record.type,record.log.join(","))}}visit(["abc","bbb",{},{get name(){console.log("read");return"xyz"}}]);
```

## prints {"mode":"minify","compress":{"passes":2},"module":true,"mangle":false}: code

```
!function(items){var entry,record;for(let index=0;index<items.length;index++){if(entry=items[index],record={log:[]},"string"==typeof entry)record.name=entry;else if(entry.name)record.log.push("object"),record.name=entry.name;else continue;record.type||(record.name.startsWith("a")?record.type="starts":(record.log.push("other"),record.type="ends")),console.log(record.name,record.type,record.log.join(","))}}(["abc","bbb",{},{get name(){console.log("read");return"xyz"}}]);
```

## prints {"mode":"copy"}: code

```
function visit(items) {
	var entry, record;
	for (let index = 0; index < items.length; index++) {
		entry = items[index];
		record = { log: [] };
		if (typeof entry === "string") {
			record.name = entry;
		} else if (entry.name) {
			record.log.push("object");
			record.name = entry.name;
		} else {
			continue;
		}
		if (!record.type) {
			if (record.name.startsWith("a")) {
				record.type = "starts";
			} else {
				if (!record.log.push("other")) {}
				record.type = "ends";
			}
		}
		console.log(record.name, record.type, record.log.join(","));
	}
}
visit(["abc", "bbb", {}, { get name() { console.log("read"); return "xyz"; } }]);

```
