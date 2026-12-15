## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] function[16,24] name[25,31] ([31,32] )[32,33] {[34,35] name[38,45] .[45,46] name[46,49] .[49,50] name[50,55] ([55,56] name[56,63] ,[63,64] name[65,74] )[74,75] ;[75,76] }[78,79] function[81,89] name[90,94] ([94,95] name[95,104] ,[104,105] name[106,110] )[110,111] {[112,113] name[116,122] ([122,123] string[123,133|124,132]="inserted" ,[133,134] name[135,144] ,[144,145] name[146,150] )[150,151] ;[151,152] }[154,155] function[157,165] name[166,172] ([172,173] name[173,178] ,[178,179] name[180,184] )[184,185] {[186,187] name[190,194] ([194,195] name[195,200] .[200,201] name[201,210] ,[210,211] name[212,216] .[216,217] name[217,221] )[221,222] ;[222,223] }[225,226] function[228,236] name[237,244] ([244,245] name[245,250] ,[250,251] name[252,256] )[256,257] {[258,259] ([262,263] function[263,271] ([272,273] name[273,282] ,[282,283] name[284,288] )[288,289] {[290,291] name[295,301] ([301,302] string[302,311|303,310]="swapped" ,[311,312] name[313,317] ,[317,318] name[319,328] )[328,329] ;[329,330] }[333,334] )[334,335] ([335,336] name[336,341] .[341,342] name[342,351] ,[351,352] name[353,357] .[357,358] name[358,362] )[362,363] ;[363,364] }[366,367] var[369,372] name[373,376] =[377,378] [[379,380] ][380,381] ;[381,382] var[384,387] name[388,393] =[394,395] {[396,397] name[400,403] name[404,413] ([413,414] )[414,415] {[416,417] name[421,424] .[424,425] name[425,429] ([429,430] string[430,441|431,440]="container" )[441,442] ;[442,443] return[447,453] string[454,460|455,459]="root" ;[460,461] }[464,465] }[467,468] ;[468,469] var[471,474] name[475,479] =[480,481] {[482,483] name[486,489] name[490,494] ([494,495] )[495,496] {[497,498] name[502,505] .[505,506] name[506,510] ([510,511] string[511,517|512,516]="type" )[517,518] ;[518,519] return[523,529] string[530,535|531,534]="div" ;[535,536] }[539,540] }[542,543] ;[543,544] name[546,552] ([552,553] name[553,558] ,[558,559] name[560,564] )[564,565] ;[565,566] name[568,575] ([575,576] name[576,581] ,[581,582] name[583,587] )[587,588] ;[588,589] name[591,598] .[598,599] name[599,602] ([602,603] name[603,606] .[606,607] name[607,611] ([611,612] )[612,613] )[613,614] ;[614,615] }[616,617] )[617,618] ([618,619] )[619,620] ;[620,621] end=622
```

## parses: tree

```
Program[0,622] sourceType="module"
  body: ExpressionStatement[0,621]
    expression: CallExpression[0,620]
      callee: FunctionExpression[1,617]
        body: BlockStatement[13,617]
          body[0]: FunctionDeclaration[16,79]
            id: Identifier[25,31] name="report"
            body: BlockStatement[34,79]
              body: ExpressionStatement[38,76]
                expression: CallExpression[38,75]
                  callee: MemberExpression[38,55]
                    object: MemberExpression[38,49]
                      object: Identifier[38,45] name="console"
                      property: Identifier[46,49] name="log"
                    property: Identifier[50,55] name="apply"
                  arguments[0]: Identifier[56,63] name="console"
                  arguments[1]: Identifier[65,74] name="arguments"
          body[1]: FunctionDeclaration[81,155]
            id: Identifier[90,94] name="warn"
            params[0]: Identifier[95,104] name="container"
            params[1]: Identifier[106,110] name="type"
            body: BlockStatement[112,155]
              body: ExpressionStatement[116,152]
                expression: CallExpression[116,151]
                  callee: Identifier[116,122] name="report"
                  arguments[0]: Literal[123,133] value="inserted" raw="\"inserted\""
                  arguments[1]: Identifier[135,144] name="container"
                  arguments[2]: Identifier[146,150] name="type"
          body[2]: FunctionDeclaration[157,226]
            id: Identifier[166,172] name="insert"
            params[0]: Identifier[173,178] name="fiber"
            params[1]: Identifier[180,184] name="node"
            body: BlockStatement[186,226]
              body: ExpressionStatement[190,223]
                expression: CallExpression[190,222]
                  callee: Identifier[190,194] name="warn"
                  arguments[0]: MemberExpression[195,210]
                    object: Identifier[195,200] name="fiber"
                    property: Identifier[201,210] name="container"
                  arguments[1]: MemberExpression[212,221]
                    object: Identifier[212,216] name="node"
                    property: Identifier[217,221] name="type"
          body[3]: FunctionDeclaration[228,367]
            id: Identifier[237,244] name="swapped"
            params[0]: Identifier[245,250] name="fiber"
            params[1]: Identifier[252,256] name="node"
            body: BlockStatement[258,367]
              body: ExpressionStatement[262,364]
                expression: CallExpression[262,363]
                  callee: FunctionExpression[263,334]
                    params[0]: Identifier[273,282] name="container"
                    params[1]: Identifier[284,288] name="type"
                    body: BlockStatement[290,334]
                      body: ExpressionStatement[295,330]
                        expression: CallExpression[295,329]
                          callee: Identifier[295,301] name="report"
                          arguments[0]: Literal[302,311] value="swapped" raw="\"swapped\""
                          arguments[1]: Identifier[313,317] name="type"
                          arguments[2]: Identifier[319,328] name="container"
                  arguments[0]: MemberExpression[336,351]
                    object: Identifier[336,341] name="fiber"
                    property: Identifier[342,351] name="container"
                  arguments[1]: MemberExpression[353,362]
                    object: Identifier[353,357] name="node"
                    property: Identifier[358,362] name="type"
          body[4]: VariableDeclaration[369,382] kind="var"
            declarations: VariableDeclarator[373,381]
              id: Identifier[373,376] name="log"
              init: ArrayExpression[379,381]
          body[5]: VariableDeclaration[384,469] kind="var"
            declarations: VariableDeclarator[388,468]
              id: Identifier[388,393] name="fiber"
              init: ObjectExpression[396,468]
                properties: Property[400,465] kind="get"
                  key: Identifier[404,413] name="container"
                  value: FunctionExpression[413,465]
                    body: BlockStatement[416,465]
                      body[0]: ExpressionStatement[421,443]
                        expression: CallExpression[421,442]
                          callee: MemberExpression[421,429]
                            object: Identifier[421,424] name="log"
                            property: Identifier[425,429] name="push"
                          arguments: Literal[430,441] value="container" raw="\"container\""
                      body[1]: ReturnStatement[447,461]
                        argument: Literal[454,460] value="root" raw="\"root\""
          body[6]: VariableDeclaration[471,544] kind="var"
            declarations: VariableDeclarator[475,543]
              id: Identifier[475,479] name="node"
              init: ObjectExpression[482,543]
                properties: Property[486,540] kind="get"
                  key: Identifier[490,494] name="type"
                  value: FunctionExpression[494,540]
                    body: BlockStatement[497,540]
                      body[0]: ExpressionStatement[502,519]
                        expression: CallExpression[502,518]
                          callee: MemberExpression[502,510]
                            object: Identifier[502,505] name="log"
                            property: Identifier[506,510] name="push"
                          arguments: Literal[511,517] value="type" raw="\"type\""
                      body[1]: ReturnStatement[523,536]
                        argument: Literal[530,535] value="div" raw="\"div\""
          body[7]: ExpressionStatement[546,566]
            expression: CallExpression[546,565]
              callee: Identifier[546,552] name="insert"
              arguments[0]: Identifier[553,558] name="fiber"
              arguments[1]: Identifier[560,564] name="node"
          body[8]: ExpressionStatement[568,589]
            expression: CallExpression[568,588]
              callee: Identifier[568,575] name="swapped"
              arguments[0]: Identifier[576,581] name="fiber"
              arguments[1]: Identifier[583,587] name="node"
          body[9]: ExpressionStatement[591,615]
            expression: CallExpression[591,614]
              callee: MemberExpression[591,602]
                object: Identifier[591,598] name="console"
                property: Identifier[599,602] name="log"
              arguments: CallExpression[603,613]
                callee: MemberExpression[603,611]
                  object: Identifier[603,606] name="log"
                  property: Identifier[607,611] name="join"
```

## prints {"mode":"beautify"}: code

```
(
  function() {
    function report() {
      console.log.apply(console, arguments);
    }
    function warn(container, type) {
      report("inserted", container, type);
    }
    function insert(fiber, node) {
      warn(fiber.container, node.type);
    }
    function swapped(fiber, node) {
      (
        function(container, type) {
          report("swapped", type, container);
        }
      )(fiber.container, node.type);
    }
    var log = [];
    var fiber =
      {
        get container() {
          log.push("container");
          return "root";
        }
      };
    var node =
      {
        get type() {
          log.push("type");
          return "div";
        }
      };
    insert(fiber, node);
    swapped(fiber, node);
    console.log(log.join());
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){function report(){console.log.apply(console,arguments)}function warn(container,type){report("inserted",container,type)}function insert(fiber,node){warn(fiber.container,node.type)}function swapped(fiber,node){(function(container,type){report("swapped",type,container)})(fiber.container,node.type)}var log=[];var fiber={get container(){log.push("container");return"root"}};var node={get type(){log.push("type");return"div"}};insert(fiber,node);swapped(fiber,node);console.log(log.join())})();
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
(function(){function report(){console.log.apply(console,arguments)}var log=[],fiber={get container(){log.push("container");return"root"}},node={get type(){log.push("type");return"div"}};report("inserted",fiber.container,node.type),function(fiber,node){(function(container){report("swapped",node.type,container)})(fiber.container)}(fiber,node),console.log(log.join())})();
```

## prints {"mode":"copy"}: code

```
(function () {
	function report() {
		console.log.apply(console, arguments);
	}
	function warn(container, type) {
		report("inserted", container, type);
	}
	function insert(fiber, node) {
		warn(fiber.container, node.type);
	}
	function swapped(fiber, node) {
		(function (container, type) {
			report("swapped", type, container);
		})(fiber.container, node.type);
	}
	var log = [];
	var fiber = {
		get container() {
			log.push("container");
			return "root";
		}
	};
	var node = {
		get type() {
			log.push("type");
			return "div";
		}
	};
	insert(fiber, node);
	swapped(fiber, node);
	console.log(log.join());
})();

```
