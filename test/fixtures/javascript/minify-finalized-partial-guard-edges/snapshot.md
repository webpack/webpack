## tokenizes: tokens

```
name[0,7] .[7,8] name[8,25] =[26,27] function[28,36] ([37,38] )[38,39] {[40,41] name[43,47] :[47,48] if[49,51] ([52,53] name[53,60] .[60,61] name[61,70] .[70,71] name[71,75] )[75,76] name[77,84] .[84,85] name[85,88] ([88,89] string[89,95|90,94]="edge" )[95,96] ;[96,97] else[99,103] name[104,111] .[111,112] name[112,115] ([115,116] string[116,123|117,122]="other" )[123,124] ;[124,125] if[127,129] ([130,131] name[131,138] .[138,139] name[139,148] .[148,149] name[149,154] )[154,155] return[156,162] ;[162,163] if[165,167] ([168,169] name[169,176] .[176,177] name[177,186] .[186,187] name[187,193] )[193,194] return[195,201] ;[201,202] name[204,211] .[211,212] name[212,215] ([215,216] num[216,217] ,[217,218] num[219,220] )[220,221] ;[221,222] name[224,231] .[231,232] name[232,235] ([235,236] string[236,242|237,241]="tail" )[242,243] ;[243,244] }[245,246] ;[246,247] name[248,255] .[255,256] name[256,265] =[266,267] {[268,269] name[270,274] :[274,275] true[276,280] ,[280,281] name[282,287] :[287,288] false[289,294] ,[294,295] name[296,302] :[302,303] false[304,309] }[310,311] ;[311,312] name[313,320] .[320,321] name[321,338] ([338,339] )[339,340] ;[340,341] name[342,349] .[349,350] name[350,359] =[360,361] {[362,363] name[364,368] :[368,369] false[370,375] ,[375,376] name[377,382] :[382,383] false[384,389] ,[389,390] name[391,397] :[397,398] true[399,403] }[404,405] ;[405,406] name[407,414] .[414,415] name[415,432] ([432,433] )[433,434] ;[434,435] name[436,443] .[443,444] name[444,453] =[454,455] {[456,457] name[458,462] :[462,463] true[464,468] ,[468,469] name[470,475] :[475,476] true[477,481] ,[481,482] name[483,489] :[489,490] false[491,496] }[497,498] ;[498,499] name[500,507] .[507,508] name[508,525] ([525,526] )[526,527] ;[527,528] name[529,536] .[536,537] name[537,546] =[547,548] {[549,550] name[551,555] :[555,556] false[557,562] ,[562,563] name[564,569] :[569,570] true[571,575] ,[575,576] name[577,583] :[583,584] true[585,589] }[590,591] ;[591,592] name[593,600] .[600,601] name[601,618] ([618,619] )[619,620] ;[620,621] delete[622,628] name[629,636] .[636,637] name[637,654] ;[654,655] delete[656,662] name[663,670] .[670,671] name[671,680] ;[680,681] end=682
```

## parses: tree

```
Program[0,682] sourceType="module"
  body[0]: ExpressionStatement[0,247]
    expression: AssignmentExpression[0,246] operator="="
      left: MemberExpression[0,25]
        object: Identifier[0,7] name="console"
        property: Identifier[8,25] name="checkPartialEdges"
      right: FunctionExpression[28,246]
        body: BlockStatement[40,246]
          body[0]: LabeledStatement[43,125]
            label: Identifier[43,47] name="edge"
            body: IfStatement[49,125]
              test: MemberExpression[53,75]
                object: MemberExpression[53,70]
                  object: Identifier[53,60] name="console"
                  property: Identifier[61,70] name="edgeState"
                property: Identifier[71,75] name="edge"
              consequent: ExpressionStatement[77,97]
                expression: CallExpression[77,96]
                  callee: MemberExpression[77,88]
                    object: Identifier[77,84] name="console"
                    property: Identifier[85,88] name="log"
                  arguments: Literal[89,95] value="edge" raw="\"edge\""
              alternate: ExpressionStatement[104,125]
                expression: CallExpression[104,124]
                  callee: MemberExpression[104,115]
                    object: Identifier[104,111] name="console"
                    property: Identifier[112,115] name="log"
                  arguments: Literal[116,123] value="other" raw="\"other\""
          body[1]: IfStatement[127,163]
            test: MemberExpression[131,154]
              object: MemberExpression[131,148]
                object: Identifier[131,138] name="console"
                property: Identifier[139,148] name="edgeState"
              property: Identifier[149,154] name="first"
            consequent: ReturnStatement[156,163]
          body[2]: IfStatement[165,202]
            test: MemberExpression[169,193]
              object: MemberExpression[169,186]
                object: Identifier[169,176] name="console"
                property: Identifier[177,186] name="edgeState"
              property: Identifier[187,193] name="second"
            consequent: ReturnStatement[195,202]
          body[3]: ExpressionStatement[204,222]
            expression: CallExpression[204,221]
              callee: MemberExpression[204,215]
                object: Identifier[204,211] name="console"
                property: Identifier[212,215] name="log"
              arguments[0]: Literal[216,217] value=7 raw="7"
              arguments[1]: Literal[219,220] value=7 raw="7"
          body[4]: ExpressionStatement[224,244]
            expression: CallExpression[224,243]
              callee: MemberExpression[224,235]
                object: Identifier[224,231] name="console"
                property: Identifier[232,235] name="log"
              arguments: Literal[236,242] value="tail" raw="\"tail\""
  body[1]: ExpressionStatement[248,312]
    expression: AssignmentExpression[248,311] operator="="
      left: MemberExpression[248,265]
        object: Identifier[248,255] name="console"
        property: Identifier[256,265] name="edgeState"
      right: ObjectExpression[268,311]
        properties[0]: Property[270,280] kind="init"
          key: Identifier[270,274] name="edge"
          value: Literal[276,280] value=true raw="true"
        properties[1]: Property[282,294] kind="init"
          key: Identifier[282,287] name="first"
          value: Literal[289,294] value=false raw="false"
        properties[2]: Property[296,309] kind="init"
          key: Identifier[296,302] name="second"
          value: Literal[304,309] value=false raw="false"
  body[2]: ExpressionStatement[313,341]
    expression: CallExpression[313,340]
      callee: MemberExpression[313,338]
        object: Identifier[313,320] name="console"
        property: Identifier[321,338] name="checkPartialEdges"
  body[3]: ExpressionStatement[342,406]
    expression: AssignmentExpression[342,405] operator="="
      left: MemberExpression[342,359]
        object: Identifier[342,349] name="console"
        property: Identifier[350,359] name="edgeState"
      right: ObjectExpression[362,405]
        properties[0]: Property[364,375] kind="init"
          key: Identifier[364,368] name="edge"
          value: Literal[370,375] value=false raw="false"
        properties[1]: Property[377,389] kind="init"
          key: Identifier[377,382] name="first"
          value: Literal[384,389] value=false raw="false"
        properties[2]: Property[391,403] kind="init"
          key: Identifier[391,397] name="second"
          value: Literal[399,403] value=true raw="true"
  body[4]: ExpressionStatement[407,435]
    expression: CallExpression[407,434]
      callee: MemberExpression[407,432]
        object: Identifier[407,414] name="console"
        property: Identifier[415,432] name="checkPartialEdges"
  body[5]: ExpressionStatement[436,499]
    expression: AssignmentExpression[436,498] operator="="
      left: MemberExpression[436,453]
        object: Identifier[436,443] name="console"
        property: Identifier[444,453] name="edgeState"
      right: ObjectExpression[456,498]
        properties[0]: Property[458,468] kind="init"
          key: Identifier[458,462] name="edge"
          value: Literal[464,468] value=true raw="true"
        properties[1]: Property[470,481] kind="init"
          key: Identifier[470,475] name="first"
          value: Literal[477,481] value=true raw="true"
        properties[2]: Property[483,496] kind="init"
          key: Identifier[483,489] name="second"
          value: Literal[491,496] value=false raw="false"
  body[6]: ExpressionStatement[500,528]
    expression: CallExpression[500,527]
      callee: MemberExpression[500,525]
        object: Identifier[500,507] name="console"
        property: Identifier[508,525] name="checkPartialEdges"
  body[7]: ExpressionStatement[529,592]
    expression: AssignmentExpression[529,591] operator="="
      left: MemberExpression[529,546]
        object: Identifier[529,536] name="console"
        property: Identifier[537,546] name="edgeState"
      right: ObjectExpression[549,591]
        properties[0]: Property[551,562] kind="init"
          key: Identifier[551,555] name="edge"
          value: Literal[557,562] value=false raw="false"
        properties[1]: Property[564,575] kind="init"
          key: Identifier[564,569] name="first"
          value: Literal[571,575] value=true raw="true"
        properties[2]: Property[577,589] kind="init"
          key: Identifier[577,583] name="second"
          value: Literal[585,589] value=true raw="true"
  body[8]: ExpressionStatement[593,621]
    expression: CallExpression[593,620]
      callee: MemberExpression[593,618]
        object: Identifier[593,600] name="console"
        property: Identifier[601,618] name="checkPartialEdges"
  body[9]: ExpressionStatement[622,655]
    expression: UnaryExpression[622,654] prefix operator="delete"
      argument: MemberExpression[629,654]
        object: Identifier[629,636] name="console"
        property: Identifier[637,654] name="checkPartialEdges"
  body[10]: ExpressionStatement[656,681]
    expression: UnaryExpression[656,680] prefix operator="delete"
      argument: MemberExpression[663,680]
        object: Identifier[663,670] name="console"
        property: Identifier[671,680] name="edgeState"
```

## prints {"mode":"beautify"}: code

```
console.checkPartialEdges = function () {
  edge: if (console.edgeState.edge) console.log("edge"); else console.log(
    "other"
  );
  if (console.edgeState.first) return;
  if (console.edgeState.second) return;
  console.log(7, 7);
  console.log("tail");
};
console.edgeState = { edge: true, first: false, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: false, second: true };
console.checkPartialEdges();
console.edgeState = { edge: true, first: true, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: true, second: true };
console.checkPartialEdges();
delete console.checkPartialEdges;
delete console.edgeState;
```

## prints {"mode":"minify"}: code

```
console.checkPartialEdges=function(){edge:if(console.edgeState.edge)console.log("edge");else console.log("other");if(console.edgeState.first)return;if(console.edgeState.second)return;console.log(7,7);console.log("tail")};console.edgeState={edge:true,first:false,second:false};console.checkPartialEdges();console.edgeState={edge:false,first:false,second:true};console.checkPartialEdges();console.edgeState={edge:true,first:true,second:false};console.checkPartialEdges();console.edgeState={edge:false,first:true,second:true};console.checkPartialEdges();delete console.checkPartialEdges;delete console.edgeState;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"script","module":false}: code

```
console.checkPartialEdges=function(){console.edgeState.edge?console.log("edge"):console.log("other"),console.edgeState.first||console.edgeState.second||(console.log(7,7),console.log("tail"))},console.edgeState={edge:!0,first:!1,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!1,second:!0},console.checkPartialEdges(),console.edgeState={edge:!0,first:!0,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!0,second:!0},console.checkPartialEdges(),delete console.checkPartialEdges,delete console.edgeState;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"module","module":true}: code

```
console.checkPartialEdges=function(){console.edgeState.edge?console.log("edge"):console.log("other"),console.edgeState.first||console.edgeState.second||(console.log(7,7),console.log("tail"))},console.edgeState={edge:!0,first:!1,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!1,second:!0},console.checkPartialEdges(),console.edgeState={edge:!0,first:!0,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!0,second:!0},console.checkPartialEdges(),delete console.checkPartialEdges,delete console.edgeState;
```

## prints {"mode":"copy"}: code

```
console.checkPartialEdges = function () {
	edge: if (console.edgeState.edge) console.log("edge");
	else console.log("other");
	if (console.edgeState.first) return;
	if (console.edgeState.second) return;
	console.log(7, 7);
	console.log("tail");
};
console.edgeState = { edge: true, first: false, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: false, second: true };
console.checkPartialEdges();
console.edgeState = { edge: true, first: true, second: false };
console.checkPartialEdges();
console.edgeState = { edge: false, first: true, second: true };
console.checkPartialEdges();
delete console.checkPartialEdges;
delete console.edgeState;

```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":true,"sourceType":"script","module":false}: code

```
console.checkPartialEdges=function(){console.edgeState.edge?console.log("edge"):console.log("other"),console.edgeState.first||console.edgeState.second||(console.log(7,7),console.log("tail"))},console.edgeState={edge:!0,first:!1,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!1,second:!0},console.checkPartialEdges(),console.edgeState={edge:!0,first:!0,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!0,second:!0},console.checkPartialEdges(),delete console.checkPartialEdges,delete console.edgeState;
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"sourceType":"module","module":true}: code

```
console.checkPartialEdges=function(){console.edgeState.edge?console.log("edge"):console.log("other"),console.edgeState.first||console.edgeState.second||(console.log(7,7),console.log("tail"))},console.edgeState={edge:!0,first:!1,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!1,second:!0},console.checkPartialEdges(),console.edgeState={edge:!0,first:!0,second:!1},console.checkPartialEdges(),console.edgeState={edge:!1,first:!0,second:!0},console.checkPartialEdges(),delete console.checkPartialEdges,delete console.edgeState;
```
